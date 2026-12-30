// Las pantallas comparten una malla. Cada vértice se proyecta desde un arco
// del anillo, con una pequeña separación en profundidad entre proyectos.
const vertex = `#version 300 es
in vec2 uv;
out vec2 st;
out float light;
uniform float offset, arrival, speed, zoom;
uniform vec2 frame, pointer, origin;
void main(){
  st = uv;
  float center = offset * .62831853;
  float angle = center + (uv.x - .5) * .58;
  float side = smoothstep(.03, 1., abs(offset));
  float x = sin(angle) + .071 * sin(center);
  float y = uv.y * 2. - 1.;
  float z = 1. - cos(angle) + .145 * side;
  z += .154 * abs(speed) + .45 * arrival;
  z += .014 * pointer.y * y - .04 * x * pointer.x;
  float w = 1. + z / .77;
  float tilt = x * (speed * .21 + arrival * .21);
  gl_Position = vec4(
    frame.x * x / .2714 + .008 * pointer.x,
    frame.y * (y + tilt - .16 * arrival) + .012 * pointer.y,
    0., w);
  gl_Position.xy += origin * w;
  light = 1. - .36 * side - .12 * abs(sin(angle));
  if (zoom > 0.) {
    if (abs(offset) < .5) {
      // Desplegar el arco en un plano frontal. Al final, cada esquina
      // coincide con la ventana y la textura encaja con la portada CSS.
      float lift = 4. * zoom * (1. - zoom);
      vec2 plane = uv * 2. - 1.;
      gl_Position = mix(gl_Position, vec4(plane * .70, 0., .70), zoom);
      gl_Position.w += lift * (.036 * plane.y - .022 * plane.x);
      gl_Position.y += .035 * lift;
      light = mix(light, 1., zoom);
    } else {
      // Las pantallas vecinas se alejan detrás de la elegida.
      gl_Position.x += sign(offset) * zoom * 1.55;
      gl_Position.w += zoom * .38;
      light *= 1. - .78 * zoom;
    }
  }
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 st;
in float light;
out vec4 color;
uniform sampler2D picture;
uniform vec2 size, crop, pointer;
uniform float focusX;
uniform float speed, arrival, zoom, offset;
void main(){
  // Recorte redondeado con un borde fino iluminado.
  float r = clamp(size.x * .016, 7., 22.) * (1. - zoom);
  vec2 d = abs((st - .5) * size) - .5 * size + r;
  float sdf = length(max(d,0.)) + min(max(d.x,d.y),0.) - r;
  float aa = max(.35, fwidth(sdf));
  float mask = 1. - smoothstep(-aa, aa, sdf);
  if(mask <= 0.) discard;
  vec2 p = (st - .5) * mix(.96 - .045 * abs(speed), 1., zoom);
  vec2 uv = .5 + (p - pointer * .016) * crop;
  uv.x += (1. - crop.x) * focusX;
  vec3 photo = texture(picture, uv).rgb;
  float horizontal = 1. - smoothstep(.0,.78,st.x);
  float bottom = 1. - smoothstep(.0,.72,st.y);
  float portrait = smoothstep(.67,1.15,size.y / size.x);
  float shadow = mix(.52 * horizontal + .31 * bottom,.71 * bottom + .14 * horizontal,portrait);
  vec3 ink = vec3(.046,.023,.02);
  vec3 rgb = mix(photo * light, ink, shadow * (1. - zoom));
  float beam = max(0.,1. - abs(st.x + .24*st.y - arrival*2.2 + .4));
  rgb += .16 * pow(beam, 6.) * smoothstep(.0,.12,arrival);
  // El reflejo recorre la pantalla según su ángulo, incluso al arrastrar hacia atrás.
  float band = st.x + (st.y - .5) * .23 - .5 + offset * 1.6;
  float sheen = 1. - smoothstep(0., .48, abs(band));
  rgb += vec3(1., .94, .86) * (.12 * sheen + .035 * sheen * sheen) * abs(speed);
  rgb += .105 * smoothstep(-1.3 * aa,-.3 * aa,sdf) * (1. - zoom);
  if (zoom > 0. && abs(offset) < .5) {
    float glint = 1. - smoothstep(.0, .34, abs(st.x + .22 * st.y + .32 - zoom * 1.86));
    rgb += vec3(.09,.083,.068) * glint * (4. * zoom * (1. - zoom));
  }
  color = vec4(rgb * mask,mask);
}`;

function program(gl) {
  const result = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(result, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(result);
  if (!gl.getProgramParameter(result, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(result));
  gl.useProgram(result);
  return result;
}

export function screens(canvas, images) {
  const gl = canvas.getContext('webgl2', { alpha: true, depth: false, antialias: false });
  if (!gl) return null;
  const pipeline = program(gl);
  const uniform = (name) => gl.getUniformLocation(pipeline, name);
  const focusX = uniform('focusX');
  const origin = uniform('origin');
  const { offset, arrival, speed, zoom, pointer, size, frame, crop } = Object.fromEntries(
    ['offset', 'arrival', 'speed', 'zoom', 'pointer', 'size', 'frame', 'crop'].map((key) => [
      key,
      uniform(key),
    ]),
  );
  const coords = [];
  for (let i = 0; i <= 80; i++) coords.push(i / 80, 0, i / 80, 1);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(coords), gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(pipeline, 'uv');
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  // Índices circulares fijos. Conservar el centro y dos pantallas por lado.
  const count = images.length;
  const wrap = (i) => ((i % count) + count) % count;
  const textures = new Array(count).fill(null);
  const order = [-2, 2, -1, 1, 0];
  const neighbors = [1, -1, 2, -2];
  let lastCenter;
  function bind(index) {
    if (!textures[index]) {
      const img = images[index];
      if (!img.complete || !img.naturalWidth) return false;
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      textures[index] = tex;
    } else gl.bindTexture(gl.TEXTURE_2D, textures[index]);
    return true;
  }
  let ratio, viewportRatio;
  return {
    // Subir como máximo una textura por turno libre del navegador.
    prepare(center) {
      for (const rel of neighbors) {
        const index = wrap(center + rel);
        if (!textures[index] && bind(index)) return true;
      }
      return false;
    },
    resize(w, h, center) {
      const width = canvas.clientWidth,
        height = canvas.clientHeight;
      if (!width || !height) return;
      // Durante el zoom cambia la proyección, sin reasignar el búfer de dibujo.
      if (center == null || !ratio) {
        const dpi = Math.min(devicePixelRatio, 2, Math.sqrt(2200000 / (width * height)));
        const pixelsX = Math.round(width * dpi);
        const pixelsY = Math.round(height * dpi);
        if (canvas.width !== pixelsX) canvas.width = pixelsX;
        if (canvas.height !== pixelsY) canvas.height = pixelsY;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      gl.uniform2f(size, w, h);
      gl.uniform2f(frame, w / width, h / height);
      gl.uniform2f(origin, 0, center == null ? 0 : 1 - (2 * center) / height);
      ratio = w / h;
      viewportRatio = width / height;
    },
    draw(position, entry, velocity, x, y, opening) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(arrival, entry);
      gl.uniform1f(speed, velocity);
      gl.uniform1f(zoom, opening);
      gl.uniform2f(pointer, x, y);
      const center = Math.round(position);
      if (lastCenter !== center) {
        lastCenter = center;
        for (let i = 0; i < count; i++) {
          const distance = wrap(i - center);
          if (textures[i] && Math.min(distance, count - distance) > 2) {
            gl.deleteTexture(textures[i]);
            textures[i] = null;
          }
        }
      }
      for (const rel of order) {
        if (opening > 0.94 && rel !== 0) continue;
        const i = center + rel;
        if (Math.abs(i - position) > 1.63) continue;
        const index = wrap(i);
        if (!bind(index)) continue;
        const img = images[index];
        const unfold = rel === 0 ? opening : 0;
        const aspect = ratio + (viewportRatio - ratio) * unfold;
        const scale = (aspect * img.naturalHeight) / img.naturalWidth;
        gl.uniform1f(focusX, Number(img.dataset.focus) * (1 - unfold));
        gl.uniform2f(crop, Math.min(scale, 1), Math.min(1 / scale, 1));
        gl.uniform1f(offset, i - position);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, coords.length / 2);
      }
    },
  };
}
