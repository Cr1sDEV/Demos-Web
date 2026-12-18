// Ilustraciones vectoriales originales para Clínica Veterinaria Tolwaka (Curicó)
// Estilo sticker editorial con trazos ink (#1E2B2A) y grupos animables por CSS/JS.

function tagFontSize(text) {
  const len = String(text || '').trim().length;
  if (len <= 4) return 10.5;
  if (len <= 6) return 8.2;
  if (len <= 8) return 6.8;
  return 5.8;
}

export function createDogSVG({ tag = '?', sleeping = false, size = 240 } = {}) {
  const sleepClass = sleeping ? ' is-sleeping' : '';
  const fontSize = tagFontSize(tag);
  return `
    <svg class="pet-svg pet-dog${sleepClass}" viewBox="0 0 240 240" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sombra de apoyo -->
      <ellipse cx="120" cy="216" rx="72" ry="11" fill="#1E2B2A" opacity="0.12" />

      <!-- Cola alegre (detrás del cuerpo) -->
      <g class="pet-tail">
        <path
          d="M160 176 C190 166 206 138 197 115 C192 104 179 109 177 121 C174 139 166 152 154 160 Z"
          fill="#E9A05B"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          d="M194 114 C191 108 183 111 180 120 C179 125 184 127 189 124 C194 121 196 118 194 114 Z"
          fill="#FFF6E9"
        />
      </g>

      <!-- Cuerpo sentado -->
      <g class="pet-body">
        <path
          d="M74 196 C70 156 84 126 120 126 C156 126 170 156 166 196 C165 206 152 212 120 212 C88 212 75 206 74 196 Z"
          fill="#E9A05B"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <!-- Pecho crema -->
        <path
          d="M97 146 C106 136 134 136 143 146 C147 166 139 188 120 192 C101 188 93 166 97 146 Z"
          fill="#FFF6E9"
        />
        <!-- Patita izquierda -->
        <g class="pet-paw-l">
          <ellipse cx="94" cy="206" rx="17" ry="10.5" fill="#FFF6E9" stroke="#1E2B2A" stroke-width="3" />
          <path d="M88 202 V211 M95 201 V212 M102 203 V211" stroke="#1E2B2A" stroke-width="2.2" stroke-linecap="round" />
        </g>
        <!-- Patita derecha (puede saludar en CTA) -->
        <g class="pet-paw-r pet-wave-paw">
          <ellipse cx="146" cy="206" rx="17" ry="10.5" fill="#FFF6E9" stroke="#1E2B2A" stroke-width="3" />
          <path d="M138 203 V211 M145 201 V212 M152 202 V211" stroke="#1E2B2A" stroke-width="2.2" stroke-linecap="round" />
        </g>

        <!-- Collar clínico teal + placa butter -->
        <path
          d="M86 128 Q120 143 154 128 L152 141 Q120 155 88 141 Z"
          fill="#0F6E64"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <circle cx="120" cy="146" r="3" fill="#FFD36E" stroke="#1E2B2A" stroke-width="2" />
        <g class="pet-tag">
          <circle cx="120" cy="164" r="19" fill="#FFD36E" stroke="#1E2B2A" stroke-width="2.8" />
          <circle cx="120" cy="164" r="15" fill="none" stroke="#1E2B2A" stroke-width="1" stroke-dasharray="2 3" opacity="0.35" />
          <text
            class="pet-tag-text"
            x="120"
            y="167.2"
            text-anchor="middle"
            font-family="'Bricolage Grotesque', sans-serif"
            font-weight="800"
            font-size="${fontSize}"
            fill="#1E2B2A"
          >${escapeXml(tag)}</text>
        </g>
      </g>

      <!-- Cabeza y expresiones -->
      <g class="pet-head">
        <!-- Orejas caídas -->
        <g class="pet-ear-l">
          <path
            d="M72 68 C50 71 42 98 48 121 C52 134 67 134 73 119 C78 106 80 86 78 72 Z"
            fill="#D68742"
            stroke="#1E2B2A"
            stroke-width="3"
            stroke-linejoin="round"
          />
        </g>
        <g class="pet-ear-r">
          <path
            d="M168 68 C190 71 198 98 192 121 C188 134 173 134 167 119 C162 106 160 86 162 72 Z"
            fill="#D68742"
            stroke="#1E2B2A"
            stroke-width="3"
            stroke-linejoin="round"
          />
        </g>

        <!-- Silueta cabeza -->
        <path
          d="M68 86 C68 48 89 34 120 34 C151 34 172 48 172 86 C172 117 151 132 120 132 C89 132 68 117 68 86 Z"
          fill="#E9A05B"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linejoin="round"
        />

        <!-- Mechón superior y mancha suave en ojo izquierdo -->
        <path
          d="M111 36 Q117 21 124 34 Q131 24 134 36"
          fill="#E9A05B"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <ellipse cx="95" cy="80" rx="18" ry="17" fill="#D68742" opacity="0.42" />

        <!-- Mejillas blush -->
        <ellipse cx="82" cy="100" rx="8.5" ry="5" fill="#FFC9C0" opacity="0.85" />
        <ellipse cx="158" cy="100" rx="8.5" ry="5" fill="#FFC9C0" opacity="0.85" />

        <!-- Hocico crema -->
        <ellipse cx="120" cy="105" rx="31" ry="22" fill="#FFF6E9" stroke="#1E2B2A" stroke-width="3" />

        <!-- Lengua alegre -->
        <g class="pet-tongue">
          <path
            d="M112 114 Q120 113 128 114 L127 126 C127 133 113 133 113 126 Z"
            fill="#FFC9C0"
            stroke="#1E2B2A"
            stroke-width="2.6"
            stroke-linejoin="round"
          />
          <path d="M120 115 V125" stroke="#1E2B2A" stroke-width="1.8" stroke-linecap="round" opacity="0.45" />
        </g>

        <!-- Boca y nariz -->
        <path
          d="M120 103 V110 M107 110 Q113.5 117 120 110 Q126.5 117 133 110"
          stroke="#1E2B2A"
          stroke-width="2.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M110 94 Q120 89 130 94 Q128 104 120 105 Q112 104 110 94 Z"
          fill="#1E2B2A"
        />
        <ellipse cx="117" cy="94.5" rx="3" ry="1.6" fill="#FFFDF8" opacity="0.7" />

        <!-- Cejas (cambian a gris en modo senior) -->
        <g class="pet-brows">
          <path d="M86 63 Q96 58 105 62" stroke="#1E2B2A" stroke-width="3.2" stroke-linecap="round" />
          <path d="M135 62 Q144 58 154 63" stroke="#1E2B2A" stroke-width="3.2" stroke-linecap="round" />
        </g>

        <!-- Ojos que siguen el cursor + párpados -->
        <g class="pet-eye" data-cx="96" data-cy="80">
          <circle cx="96" cy="80" r="11.5" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.8" />
          <g class="pet-pupil">
            <circle cx="96" cy="80" r="6" fill="#1E2B2A" />
            <circle cx="98.5" cy="77.5" r="2.2" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="96" cy="80" rx="12.5" ry="12.5" fill="#E9A05B" />
          <path class="pet-sleep-arc" d="M87 81 Q96 88 105 81" stroke="#1E2B2A" stroke-width="2.8" stroke-linecap="round" />
        </g>

        <g class="pet-eye" data-cx="144" data-cy="80">
          <circle cx="144" cy="80" r="11.5" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.8" />
          <g class="pet-pupil">
            <circle cx="144" cy="80" r="6" fill="#1E2B2A" />
            <circle cx="146.5" cy="77.5" r="2.2" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="144" cy="80" rx="12.5" ry="12.5" fill="#E9A05B" />
          <path class="pet-sleep-arc" d="M135 81 Q144 88 153 81" stroke="#1E2B2A" stroke-width="2.8" stroke-linecap="round" />
        </g>

        <!-- Gafas modo senior (ocultas por defecto) -->
        <g class="pet-glasses">
          <circle cx="96" cy="80" r="15.5" fill="#BFE6D6" fill-opacity="0.24" stroke="#0F6E64" stroke-width="3" />
          <circle cx="144" cy="80" r="15.5" fill="#BFE6D6" fill-opacity="0.24" stroke="#0F6E64" stroke-width="3" />
          <path d="M111.5 80 Q120 76 128.5 80" stroke="#0F6E64" stroke-width="3" stroke-linecap="round" />
          <path d="M80.5 78 L70 74 M159.5 78 L170 74" stroke="#0F6E64" stroke-width="2.8" stroke-linecap="round" />
          <path d="M88 73 L93 70 M136 73 L141 70" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round" opacity="0.85" />
        </g>
      </g>

      <!-- Zzz modo dormido -->
      <g class="pet-zzz" fill="#0F6E64" font-family="'Bricolage Grotesque', sans-serif" font-weight="800">
        <text class="zzz-1" x="174" y="54" font-size="14">z</text>
        <text class="zzz-2" x="188" y="39" font-size="18">Z</text>
        <text class="zzz-3" x="204" y="25" font-size="22">Z</text>
      </g>
    </svg>
  `;
}

export function createCatSVG({ tag = '?', sleeping = false, size = 240 } = {}) {
  const sleepClass = sleeping ? ' is-sleeping' : '';
  const fontSize = tagFontSize(tag);
  return `
    <svg class="pet-svg pet-cat${sleepClass}" viewBox="0 0 240 240" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sombra de apoyo -->
      <ellipse cx="120" cy="216" rx="66" ry="11" fill="#1E2B2A" opacity="0.12" />

      <!-- Cola curva alta y estilizada -->
      <g class="pet-tail">
        <path
          d="M152 192 C188 188 205 156 196 122 C190 100 205 84 214 92"
          stroke="#1E2B2A"
          stroke-width="20"
          stroke-linecap="round"
        />
        <path
          d="M152 192 C188 188 205 156 196 122 C190 100 205 84 214 92"
          stroke="#A9B4C2"
          stroke-width="14"
          stroke-linecap="round"
        />
        <path
          d="M196 122 C192 107 199 95 207 91"
          stroke="#7E8B9B"
          stroke-width="5"
          stroke-dasharray="4 7"
          stroke-linecap="round"
        />
      </g>

      <!-- Cuerpo esbelto sentado -->
      <g class="pet-body">
        <path
          d="M82 198 C80 160 92 128 120 128 C148 128 160 160 158 198 C157 207 146 212 120 212 C94 212 83 207 82 198 Z"
          fill="#A9B4C2"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <!-- Pecho crema -->
        <path
          d="M101 144 C108 135 132 135 139 144 C143 166 135 189 120 193 C105 189 97 166 101 144 Z"
          fill="#FFF6E9"
        />
        <!-- Patitas juntas -->
        <g class="pet-paw-l">
          <ellipse cx="103" cy="206" rx="14" ry="9.5" fill="#FFF6E9" stroke="#1E2B2A" stroke-width="3" />
          <path d="M99 203 V210 M106 202 V210" stroke="#1E2B2A" stroke-width="2" stroke-linecap="round" />
        </g>
        <g class="pet-paw-r pet-wave-paw">
          <ellipse cx="137" cy="206" rx="14" ry="9.5" fill="#FFF6E9" stroke="#1E2B2A" stroke-width="3" />
          <path d="M134 202 V210 M141 203 V210" stroke="#1E2B2A" stroke-width="2" stroke-linecap="round" />
        </g>

        <!-- Collar tangerine + placa butter -->
        <path
          d="M91 130 Q120 143 149 130 L147 142 Q120 154 93 142 Z"
          fill="#FF7A45"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <g class="pet-tag">
          <circle cx="120" cy="162" r="18" fill="#FFD36E" stroke="#1E2B2A" stroke-width="2.8" />
          <text
            class="pet-tag-text"
            x="120"
            y="165.2"
            text-anchor="middle"
            font-family="'Bricolage Grotesque', sans-serif"
            font-weight="800"
            font-size="${fontSize}"
            fill="#1E2B2A"
          >${escapeXml(tag)}</text>
        </g>
      </g>

      <!-- Cabeza de Mora -->
      <g class="pet-head">
        <!-- Orejas triangulares con interior blush -->
        <g class="pet-ear-l">
          <path d="M77 74 L69 30 Q71 23 79 27 L109 49 Z" fill="#A9B4C2" stroke="#1E2B2A" stroke-width="3" stroke-linejoin="round" />
          <path d="M81 62 L76 38 L99 52 Z" fill="#FFC9C0" />
        </g>
        <g class="pet-ear-r">
          <path d="M163 74 L171 30 Q169 23 161 27 L131 49 Z" fill="#A9B4C2" stroke="#1E2B2A" stroke-width="3" stroke-linejoin="round" />
          <path d="M159 62 L164 38 L141 52 Z" fill="#FFC9C0" />
        </g>

        <!-- Cabeza redondeada -->
        <path
          d="M70 88 C70 55 91 42 120 42 C149 42 170 55 170 88 C170 116 149 132 120 132 C91 132 70 116 70 88 Z"
          fill="#A9B4C2"
          stroke="#1E2B2A"
          stroke-width="3"
          stroke-linejoin="round"
        />

        <!-- 3 rayas tabby en la frente -->
        <path d="M120 44 V60 M108 46 L111 58 M132 46 L129 58" stroke="#7E8B9B" stroke-width="4.2" stroke-linecap="round" />
        <path d="M73 84 L82 86 M73 94 L82 95 M167 84 L158 86 M167 94 L158 95" stroke="#7E8B9B" stroke-width="3.2" stroke-linecap="round" />

        <!-- Almohadillas del hocico -->
        <circle cx="111" cy="107" r="11" fill="#FFF6E9" />
        <circle cx="129" cy="107" r="11" fill="#FFF6E9" />

        <!-- Mejillas blush -->
        <ellipse cx="84" cy="102" rx="7.5" ry="4.5" fill="#FFC9C0" opacity="0.75" />
        <ellipse cx="156" cy="102" rx="7.5" ry="4.5" fill="#FFC9C0" opacity="0.75" />

        <!-- Nariz rosa y boquita :3 -->
        <path d="M114 96 L126 96 L120 103 Z" fill="#FFC9C0" stroke="#1E2B2A" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M120 103 V107 M110 108 Q115 114 120 107 Q125 114 130 108" stroke="#1E2B2A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Bigotes -->
        <path d="M56 93 L84 97 M53 103 L83 103 M58 113 L85 109" stroke="#1E2B2A" stroke-width="2.4" stroke-linecap="round" />
        <path d="M184 93 L156 97 M187 103 L157 103 M182 113 L155 109" stroke="#1E2B2A" stroke-width="2.4" stroke-linecap="round" />

        <!-- Cejas sutiles -->
        <g class="pet-brows">
          <path d="M88 67 Q96 63 104 66" stroke="#1E2B2A" stroke-width="2.6" stroke-linecap="round" />
          <path d="M136 66 Q144 63 152 67" stroke="#1E2B2A" stroke-width="2.6" stroke-linecap="round" />
        </g>

        <!-- Ojos que siguen el cursor -->
        <g class="pet-eye" data-cx="96" data-cy="84">
          <circle cx="96" cy="84" r="11" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.8" />
          <g class="pet-pupil">
            <circle cx="96" cy="84" r="5.8" fill="#1E2B2A" />
            <circle cx="98.3" cy="81.6" r="2.1" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="96" cy="84" rx="12" ry="12" fill="#A9B4C2" />
          <path class="pet-sleep-arc" d="M87 85 Q96 92 105 85" stroke="#1E2B2A" stroke-width="2.8" stroke-linecap="round" />
        </g>

        <g class="pet-eye" data-cx="144" data-cy="84">
          <circle cx="144" cy="84" r="11" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.8" />
          <g class="pet-pupil">
            <circle cx="144" cy="84" r="5.8" fill="#1E2B2A" />
            <circle cx="146.3" cy="81.6" r="2.1" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="144" cy="84" rx="12" ry="12" fill="#A9B4C2" />
          <path class="pet-sleep-arc" d="M135 85 Q144 92 153 85" stroke="#1E2B2A" stroke-width="2.8" stroke-linecap="round" />
        </g>

        <!-- Gafas modo senior -->
        <g class="pet-glasses">
          <circle cx="96" cy="84" r="15" fill="#CDB8FF" fill-opacity="0.26" stroke="#0F6E64" stroke-width="3" />
          <circle cx="144" cy="84" r="15" fill="#CDB8FF" fill-opacity="0.26" stroke="#0F6E64" stroke-width="3" />
          <path d="M111 84 Q120 80 129 84" stroke="#0F6E64" stroke-width="3" stroke-linecap="round" />
          <path d="M81 82 L71 78 M159 82 L169 78" stroke="#0F6E64" stroke-width="2.8" stroke-linecap="round" />
          <path d="M88 77 L93 74 M136 77 L141 74" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round" opacity="0.85" />
        </g>
      </g>

      <!-- Zzz modo dormido -->
      <g class="pet-zzz" fill="#FFD36E" font-family="'Bricolage Grotesque', sans-serif" font-weight="800">
        <text class="zzz-1" x="174" y="54" font-size="14">z</text>
        <text class="zzz-2" x="188" y="39" font-size="18">Z</text>
        <text class="zzz-3" x="204" y="25" font-size="22">Z</text>
      </g>
    </svg>
  `;
}

export function createServiceIconSVG(type) {
  switch (type) {
    case 'consulta':
      return `
        <svg class="svc-svg svc-stethoscope" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#BFE6D6" stroke="#1E2B2A" stroke-width="2.5" />
          <g class="svc-part-swing">
            <path d="M25 22 V35 C25 45 31 51 39 51 C47 51 53 45 53 35 V22" stroke="#1E2B2A" stroke-width="3" stroke-linecap="round" />
            <circle cx="25" cy="21" r="3" fill="#FF7A45" stroke="#1E2B2A" stroke-width="2.2" />
            <circle cx="53" cy="21" r="3" fill="#FF7A45" stroke="#1E2B2A" stroke-width="2.2" />
            <path d="M39 51 V58 C39 63 45 65 51 62 C56 59 58 53 58 47" stroke="#1E2B2A" stroke-width="3" stroke-linecap="round" />
            <circle cx="58" cy="44" r="6" fill="#FFD36E" stroke="#1E2B2A" stroke-width="2.8" />
            <circle cx="58" cy="44" r="2.2" fill="#0F6E64" />
          </g>
        </svg>
      `;
    case 'vacunas':
      return `
        <svg class="svc-svg svc-syringe" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FFD36E" stroke="#1E2B2A" stroke-width="2.5" />
          <g transform="rotate(-38 40 40)">
            <g class="svc-plunger">
              <path d="M16 40 H28" stroke="#1E2B2A" stroke-width="3" stroke-linecap="round" />
              <path d="M16 33 V47" stroke="#1E2B2A" stroke-width="3.2" stroke-linecap="round" />
            </g>
            <rect x="28" y="33" width="26" height="14" rx="4" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.8" />
            <rect class="svc-liquid" x="34" y="35.5" width="17" height="9" rx="2" fill="#0F6E64" opacity="0.85" />
            <path d="M35 33 V37 M41 33 V37 M47 33 V37" stroke="#1E2B2A" stroke-width="1.8" stroke-linecap="round" />
            <path d="M54 40 H66" stroke="#1E2B2A" stroke-width="2.8" stroke-linecap="round" />
          </g>
        </svg>
      `;
    case 'cirugia':
      return `
        <svg class="svc-svg svc-bandage" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FFC9C0" stroke="#1E2B2A" stroke-width="2.5" />
          <g class="svc-band-a">
            <rect x="18" y="32" width="44" height="16" rx="8" transform="rotate(-32 40 40)" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.8" />
          </g>
          <g class="svc-band-b">
            <rect x="18" y="32" width="44" height="16" rx="8" transform="rotate(32 40 40)" fill="#FF7A45" stroke="#1E2B2A" stroke-width="2.8" />
            <rect x="34" y="34" width="12" height="12" rx="3" fill="#FFF6E9" stroke="#1E2B2A" stroke-width="2.2" />
            <path d="M40 37 V43 M37 40 H43" stroke="#0F6E64" stroke-width="2.2" stroke-linecap="round" />
          </g>
        </svg>
      `;
    case 'laboratorio':
      return `
        <svg class="svc-svg svc-lab" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#CDB8FF" stroke="#1E2B2A" stroke-width="2.5" />
          <path d="M31 20 H49 M34 20 V51 C34 56 36.7 59 40 59 C43.3 59 46 56 46 51 V20" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M35.5 41 H44.5 V51 C44.5 54.5 42.5 57 40 57 C37.5 57 35.5 54.5 35.5 51 Z" fill="#0F6E64" />
          <circle class="svc-bubble b1" cx="38.5" cy="48" r="2.2" fill="#BFE6D6" />
          <circle class="svc-bubble b2" cx="42" cy="43" r="1.8" fill="#FFD36E" />
          <circle class="svc-bubble b3" cx="39.5" cy="34" r="2.1" fill="#FF7A45" />
        </svg>
      `;
    case 'hospitalizacion':
    default:
      return `
        <svg class="svc-svg svc-bed" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FFF6E9" stroke="#1E2B2A" stroke-width="2.5" />
          <path d="M18 48 C18 39 27 36 40 36 C53 36 62 39 62 48 C62 56 54 60 40 60 C26 60 18 56 18 48 Z" fill="#0F6E64" stroke="#1E2B2A" stroke-width="2.8" />
          <ellipse cx="40" cy="49" rx="15" ry="6" fill="#BFE6D6" stroke="#1E2B2A" stroke-width="2" />
          <path
            class="svc-heart"
            d="M40 35 C40 35 31 29.5 31 24 C31 21 33.4 19 36 19 C38 19 39.4 20.2 40 21.6 C40.6 20.2 42 19 44 19 C46.6 19 49 21 49 24 C49 29.5 40 35 40 35 Z"
            fill="#FF7A45"
            stroke="#1E2B2A"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
        </svg>
      `;
  }
}

export function createPawSVG(size = 24, fill = 'currentColor') {
  return `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" fill="${fill}" aria-hidden="true">
      <circle cx="8" cy="12" r="3.2" />
      <circle cx="14" cy="8.5" r="3.2" />
      <circle cx="20.5" cy="9.5" r="3.2" />
      <circle cx="25" cy="14" r="3" />
      <path d="M16 14.5 C11.2 14.5 8 18.8 8.8 22.8 C9.4 25.4 12.2 26 16 25.2 C19.8 26 22.6 25.4 23.2 22.8 C24 18.8 20.8 14.5 16 14.5 Z" />
    </svg>
  `;
}

export function createBoneSVG(size = 36) {
  return `
    <svg viewBox="0 0 64 32" width="${size}" height="${Math.round(size / 2)}" fill="none" aria-hidden="true">
      <path
        d="M14 11 C11 7 5 9 6 14 C3 17 5 24 11 23 C14 23 16 21 17 19 H47 C48 21 50 23 53 23 C59 24 61 17 58 14 C59 9 53 7 50 11 C48 12 47 13 47 13 H17 C17 13 16 12 14 11 Z"
        fill="#FFFDF8"
        stroke="#1E2B2A"
        stroke-width="2.8"
        stroke-linejoin="round"
      />
    </svg>
  `;
}

export function createHeartSVG(size = 26, fill = '#FF7A45') {
  return `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" fill="none" aria-hidden="true">
      <path
        d="M16 27 C16 27 5 20.2 5 12.6 C5 8.8 7.9 6 11.4 6 C13.7 6 15.2 7.4 16 9 C16.8 7.4 18.3 6 20.6 6 C24.1 6 27 8.8 27 12.6 C27 20.2 16 27 16 27 Z"
        fill="${fill}"
        stroke="#1E2B2A"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
    </svg>
  `;
}

export function createYarnSVG(size = 34) {
  return `
    <svg viewBox="0 0 48 48" width="${size}" height="${size}" fill="none" aria-hidden="true">
      <circle cx="22" cy="24" r="15" fill="#CDB8FF" stroke="#1E2B2A" stroke-width="2.8" />
      <path d="M12 16 Q22 22 33 17 M9 25 Q22 30 36 25 M13 33 Q24 35 32 32" stroke="#1E2B2A" stroke-width="2.2" stroke-linecap="round" />
      <path d="M35 31 C40 33 43 39 38 42" stroke="#1E2B2A" stroke-width="2.6" stroke-linecap="round" />
    </svg>
  `;
}

export function mountPetPlaceholders(root = document) {
  root.querySelectorAll('[data-pet]').forEach((el) => {
    const kind = el.dataset.pet;
    const tag = el.dataset.tag || '?';
    const sleeping = el.dataset.sleeping === 'true';
    const size = parseInt(el.dataset.size || '240', 10);
    if (kind === 'dog') {
      el.innerHTML = createDogSVG({ tag, sleeping, size });
    } else if (kind === 'cat') {
      el.innerHTML = createCatSVG({ tag, sleeping, size });
    }
  });
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
