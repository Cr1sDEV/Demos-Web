// Ilustraciones vectoriales editoriales originales para Clínica Veterinaria Tolwaka (Curicó)
// Vista 3/4 orgánica, bloques planos con cel-shading sutil y trazos de tinta selectivos.

function tagFontSize(text) {
  const len = String(text || '').trim().length;
  if (len <= 5) return 9.8;
  if (len <= 6) return 9.0;
  if (len <= 8) return 7.8;
  return 6.6;
}

export function createDogSVG({ tag = '?', sleeping = false, size = 250 } = {}) {
  const sleepClass = sleeping ? ' is-sleeping' : '';
  const fontSize = tagFontSize(tag);
  return `
    <svg class="pet-svg pet-dog${sleepClass}" viewBox="0 0 260 240" width="${size}" height="${Math.round(size * 240 / 260)}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sombra suave de apoyo -->
      <ellipse cx="128" cy="218" rx="74" ry="9.5" fill="#1E2B2A" opacity="0.11" />

      <!-- Cola plumosa (detrás del anca izquierda) -->
      <g class="pet-tail">
        <path
          d="M78 188 C45 184 26 156 36 128 C40 116 53 118 53 132 C53 150 61 165 80 172 Z"
          fill="#E5954E"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <path
          d="M36 128 C40 116 53 118 53 132 C50 138 42 140 36 135 Z"
          fill="#FFF6E9"
        />
      </g>

      <!-- Cuerpo sentado en 3/4 mirando hacia la derecha -->
      <g class="pet-body">
        <!-- Anca trasera izquierda (plano posterior, sombra cálida) -->
        <path
          d="M74 198 C64 170 72 138 102 126 L132 132 C134 166 122 198 108 214 L84 214 C76 214 75 207 74 198 Z"
          fill="#CE7E3A"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <!-- Pata trasera apoyada -->
        <path
          d="M72 208 C72 201 82 199 95 201 C102 202 104 209 98 214 L78 214 C73 214 72 211 72 208 Z"
          fill="#FFF6E9"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />

        <!-- Torso principal y espalda en 3/4 -->
        <path
          d="M92 124 C106 114 148 116 164 134 C177 150 175 182 164 204 C157 212 134 213 116 210 C98 207 86 192 84 172 C82 148 84 132 92 124 Z"
          fill="#E5954E"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />

        <!-- Pecho crema orgánico -->
        <path
          d="M135 128 C156 130 171 148 167 174 C164 188 153 194 140 190 C129 186 126 160 132 138 Z"
          fill="#FFF6E9"
        />

        <!-- Pata delantera lejana (derecha, saluda en CTA) -->
        <g class="pet-wave-paw">
          <path
            d="M150 162 L166 204 C168 210 164 214 157 214 L145 214 C141 214 141 208 143 203 L139 166"
            fill="#D68642"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M145 203 H167 C173 203 177 209 172 214 H146 C142 214 142 207 145 203 Z"
            fill="#FFF6E9"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linejoin="round"
          />
          <path d="M156 208 V213 M163 208 V213" stroke="#1E2B2A" stroke-width="1.8" stroke-linecap="round" />
        </g>

        <!-- Pata delantera cercana (izquierda) -->
        <g class="pet-front-leg">
          <path
            d="M113 156 L118 204 C118 210 123 214 130 214 L144 214 C148 214 149 208 145 203 L135 198 L131 158"
            fill="#E5954E"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M118 203 H141 C148 203 151 209 147 214 H122 C118 214 117 207 118 203 Z"
            fill="#FFF6E9"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linejoin="round"
          />
          <path d="M129 208 V213 M136 208 V213" stroke="#1E2B2A" stroke-width="1.8" stroke-linecap="round" />
        </g>

        <!-- Sombra suave bajo el mentón -->
        <path d="M104 122 Q132 134 160 122 L156 130 Q132 140 106 128 Z" fill="#B86B2B" opacity="0.45" />

        <!-- Pañuelo / bandana editorial teal anudado al cuello -->
        <g class="pet-bandana">
          <path d="M97 122 L81 128 L87 137 L102 130 Z" fill="#0A544C" stroke="#1E2B2A" stroke-width="2" stroke-linejoin="round" />
          <path
            d="M97 118 Q132 130 164 120 L161 135 L139 152 L108 137 Z"
            fill="#0F6E64"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linejoin="round"
          />
          <path d="M115 129 Q136 135 154 129" stroke="#BFE6D6" stroke-width="2" stroke-linecap="round" opacity="0.45" />
          <circle cx="98" cy="126" r="4.5" fill="#0F6E64" stroke="#1E2B2A" stroke-width="2" />
        </g>

        <!-- Placa colgante horizontal butter (amplia y legible) -->
        <g class="pet-tag">
          <line x1="142" y1="146" x2="142" y2="152" stroke="#1E2B2A" stroke-width="2" />
          <rect x="116" y="151" width="52" height="21" rx="10.5" fill="#FFD36E" stroke="#1E2B2A" stroke-width="2.2" />
          <text
            class="pet-tag-text"
            x="142"
            y="164"
            text-anchor="middle"
            font-family="'Bricolage Grotesque', sans-serif"
            font-weight="800"
            font-size="${fontSize}"
            fill="#1E2B2A"
          >${escapeXml(tag)}</text>
        </g>
      </g>

      <!-- Cabeza en perspectiva 3/4 mirando hacia la derecha -->
      <g class="pet-head">
        <!-- Oreja lejana (derecha, semi-levantada con curiosidad) -->
        <g class="pet-ear-r">
          <path
            d="M150 47 C165 32 180 39 178 57 C177 67 169 72 162 68 Z"
            fill="#B86628"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linejoin="round"
          />
        </g>

        <!-- Cráneo y mejilla en 3/4 -->
        <path
          d="M90 86 C86 56 105 39 133 39 C159 39 174 56 174 82 C174 109 156 125 128 125 C103 125 92 109 90 86 Z"
          fill="#E5954E"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />

        <!-- Mechón orgánico en la frente -->
        <path
          d="M119 40 Q124 29 131 38 Q138 30 140 41"
          fill="#E5954E"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- Mancha cálida sutil en el contorno del ojo cercano -->
        <ellipse cx="129" cy="76" rx="14" ry="13" fill="#CE7E3A" opacity="0.38" />

        <!-- Hocico proyectado en 3/4 hacia la derecha -->
        <path
          d="M140 78 C156 74 183 78 189 92 C193 102 185 114 169 116 C152 118 136 111 135 98 C134 88 136 80 140 78 Z"
          fill="#FFF6E9"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <!-- Tinte canoso suave en modo senior -->
        <path
          class="pet-senior-muzzle"
          d="M140 78 C156 74 183 78 189 92 C193 102 185 114 169 116 C152 118 136 111 135 98 C134 88 136 80 140 78 Z"
          fill="#CBD5E1"
        />

        <!-- Lengüita sutil y amable -->
        <g class="pet-tongue">
          <path
            d="M159 107 C159 117 171 118 172 108 Z"
            fill="#EFA096"
            stroke="#1E2B2A"
            stroke-width="2"
            stroke-linejoin="round"
          />
        </g>

        <!-- Sonrisa editorial y nariz esculpida en la punta del hocico -->
        <path
          d="M180 95 C178 104 166 109 154 106"
          stroke="#1E2B2A"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <path
          d="M175 83 C182 80 192 83 192 90 C191 95 182 97 176 94 C173 91 173 85 175 83 Z"
          fill="#1E2B2A"
        />
        <ellipse cx="184" cy="85.5" rx="2.6" ry="1.3" fill="#FFFDF8" opacity="0.65" />

        <!-- Oreja cercana (izquierda, caída suave sobre la mejilla) -->
        <g class="pet-ear-l">
          <path
            d="M108 58 C89 59 75 82 80 107 C83 119 98 119 106 105 C113 92 117 74 114 60 Z"
            fill="#C77234"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linejoin="round"
          />
          <path d="M98 70 C92 82 91 96 95 106" stroke="#1E2B2A" stroke-width="1.6" stroke-linecap="round" opacity="0.24" />
        </g>

        <!-- Cejas expresivas -->
        <g class="pet-brows">
          <path d="M124 61 Q132 57 139 60" stroke="#5A371C" stroke-width="2.6" stroke-linecap="round" />
          <path d="M155 60 Q162 57 168 61" stroke="#5A371C" stroke-width="2.6" stroke-linecap="round" />
        </g>

        <!-- Ojos editoriales proporcionados (no círculos gigantes) -->
        <g class="pet-eye" data-cx="132" data-cy="74">
          <ellipse cx="132" cy="74" rx="6.2" ry="7.2" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.1" />
          <g class="pet-pupil">
            <circle cx="133" cy="74" r="4" fill="#1E2B2A" />
            <circle cx="134.5" cy="72.2" r="1.3" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="132" cy="74" rx="7.2" ry="8.2" fill="#E5954E" />
          <path class="pet-sleep-arc" d="M126 75 Q132 80 138 75" stroke="#1E2B2A" stroke-width="2.3" stroke-linecap="round" />
        </g>

        <g class="pet-eye" data-cx="161" data-cy="73">
          <ellipse cx="161" cy="73" rx="5.4" ry="6.8" fill="#FFFDF8" stroke="#1E2B2A" stroke-width="2.1" />
          <g class="pet-pupil">
            <circle cx="162" cy="73" r="3.7" fill="#1E2B2A" />
            <circle cx="163.3" cy="71.4" r="1.2" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="161" cy="73" rx="6.4" ry="7.8" fill="#E5954E" />
          <path class="pet-sleep-arc" d="M156 74 Q161 79 166 74" stroke="#1E2B2A" stroke-width="2.3" stroke-linecap="round" />
        </g>

        <!-- Gafas editoriales modo senior -->
        <g class="pet-glasses">
          <circle cx="132" cy="74" r="11.5" fill="#BFE6D6" fill-opacity="0.22" stroke="#0F6E64" stroke-width="2.4" />
          <circle cx="161" cy="73" r="10.5" fill="#BFE6D6" fill-opacity="0.22" stroke="#0F6E64" stroke-width="2.4" />
          <path d="M143.5 73.5 Q147 71 150.5 73" stroke="#0F6E64" stroke-width="2.3" stroke-linecap="round" />
          <path d="M120.5 72 L106 68" stroke="#0F6E64" stroke-width="2.2" stroke-linecap="round" />
          <path d="M126 68 L130 66 M156 67 L159 65.5" stroke="#FFFDF8" stroke-width="1.7" stroke-linecap="round" opacity="0.85" />
        </g>
      </g>

      <!-- Zzz modo dormido -->
      <g class="pet-zzz" fill="#0F6E64" font-family="'Bricolage Grotesque', sans-serif" font-weight="800">
        <text class="zzz-1" x="188" y="54" font-size="14">z</text>
        <text class="zzz-2" x="202" y="38" font-size="18">Z</text>
        <text class="zzz-3" x="218" y="24" font-size="22">Z</text>
      </g>
    </svg>
  `;
}

export function createCatSVG({ tag = '?', sleeping = false, size = 240 } = {}) {
  const sleepClass = sleeping ? ' is-sleeping' : '';
  const fontSize = tagFontSize(tag);
  return `
    <svg class="pet-svg pet-cat${sleepClass}" viewBox="0 0 260 240" width="${size}" height="${Math.round(size * 240 / 260)}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sombra suave de apoyo -->
      <ellipse cx="136" cy="218" rx="68" ry="9" fill="#1E2B2A" opacity="0.11" />

      <!-- Cola larga en S elegante (con punta crema) -->
      <g class="pet-tail">
        <path
          d="M174 198 C206 196 226 168 220 132 C216 106 230 88 238 96"
          stroke="#1E2B2A"
          stroke-width="17"
          stroke-linecap="round"
        />
        <path
          d="M174 198 C206 196 226 168 220 132 C216 106 230 88 238 96"
          stroke="#36444B"
          stroke-width="12.6"
          stroke-linecap="round"
        />
        <path
          d="M226 101 C231 92 236 93 238 96"
          stroke="#FFF6E9"
          stroke-width="11"
          stroke-linecap="round"
        />
      </g>

      <!-- Cuerpo esbelto tuxedo sentado en 3/4 mirando hacia la izquierda -->
      <g class="pet-body">
        <!-- Lomo arqueado y torso principal en carbón-pizarra cálido -->
        <path
          d="M98 132 C108 114 146 113 168 130 C190 147 195 182 184 203 C178 213 154 214 128 213 C104 212 94 202 96 184 C98 164 92 146 98 132 Z"
          fill="#36444B"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />

        <!-- Sombra cel-shading en el anca trasera derecha -->
        <path
          d="M145 162 C166 156 184 168 182 193 C180 206 166 212 150 212 C138 209 136 184 145 162 Z"
          fill="#263137"
        />
        <path
          d="M148 166 C166 162 178 172 178 192"
          stroke="#1E2B2A"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.55"
        />

        <!-- Pechera tuxedo crema -->
        <path
          d="M97 132 C107 128 127 132 132 152 C136 170 128 190 116 194 C104 190 95 168 97 132 Z"
          fill="#FFF6E9"
        />

        <!-- Pata delantera lejana (izquierda, saluda en CTA) -->
        <g class="pet-wave-paw">
          <path
            d="M98 164 L93 204 C92 210 96 214 103 214 L115 214 C118 214 119 208 115 204 L109 164"
            fill="#2B373D"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <!-- Calcetín crema -->
          <path
            d="M93 202 H112 C117 203 118 210 114 214 H95 C90 214 89 207 93 202 Z"
            fill="#FFF6E9"
            stroke="#1E2B2A"
            stroke-width="2.1"
            stroke-linejoin="round"
          />
        </g>

        <!-- Pata delantera cercana -->
        <g class="pet-front-leg">
          <path
            d="M115 162 L117 204 C117 210 122 214 129 214 L140 214 C144 214 145 208 140 204 L132 200 L131 162"
            fill="#36444B"
            stroke="#1E2B2A"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <!-- Calcetín crema -->
          <path
            d="M116 202 H136 C142 203 144 210 139 214 H118 C113 214 112 207 116 202 Z"
            fill="#FFF6E9"
            stroke="#1E2B2A"
            stroke-width="2.1"
            stroke-linejoin="round"
          />
          <path d="M123 208 V213 M129 208 V213" stroke="#1E2B2A" stroke-width="1.6" stroke-linecap="round" />
        </g>

        <!-- Collar delgado tangerine + placa colgante butter -->
        <path
          d="M96 118 Q126 131 158 120 L156 129 Q126 140 97 127 Z"
          fill="#FF7A45"
          stroke="#1E2B2A"
          stroke-width="2.1"
          stroke-linejoin="round"
        />
        <g class="pet-tag">
          <line x1="118" y1="133" x2="118" y2="139" stroke="#1E2B2A" stroke-width="2" />
          <rect x="93" y="138" width="50" height="20" rx="10" fill="#FFD36E" stroke="#1E2B2A" stroke-width="2.1" />
          <text
            class="pet-tag-text"
            x="118"
            y="151"
            text-anchor="middle"
            font-family="'Bricolage Grotesque', sans-serif"
            font-weight="800"
            font-size="${fontSize}"
            fill="#1E2B2A"
          >${escapeXml(tag)}</text>
        </g>
      </g>

      <!-- Cabeza felina elegante en 3/4 mirando hacia la izquierda -->
      <g class="pet-head">
        <!-- Oreja lejana (izquierda) -->
        <g class="pet-ear-l">
          <path d="M94 61 L82 25 Q85 20 93 24 L117 46 Z" fill="#263137" stroke="#1E2B2A" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M95 55 L89 34 L109 47 Z" fill="#EBA69B" />
        </g>

        <!-- Oreja cercana (derecha, ligeramente más abierta en 3/4) -->
        <g class="pet-ear-r">
          <path d="M140 46 L167 23 Q174 21 175 29 L167 69 Z" fill="#36444B" stroke="#1E2B2A" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M147 48 L166 33 L161 61 Z" fill="#EBA69B" />
        </g>

        <!-- Silueta cabeza felina refinada -->
        <path
          d="M84 82 C84 52 104 42 130 42 C156 42 172 58 170 86 C168 110 148 124 122 124 C98 124 84 106 84 82 Z"
          fill="#36444B"
          stroke="#1E2B2A"
          stroke-width="2.2"
          stroke-linejoin="round"
        />

        <!-- Mancha blanca tuxedo en hocico y mentón -->
        <path
          d="M86 92 C92 84 106 84 114 92 C121 98 130 96 134 104 C135 114 122 124 108 122 C94 120 84 108 86 92 Z"
          fill="#FFF6E9"
        />

        <!-- Naricita triangular terracota y boquita serena -->
        <path d="M96 92 L106 92 L100 98 Z" fill="#EBA69B" stroke="#1E2B2A" stroke-width="1.8" stroke-linejoin="round" />
        <path
          d="M100 98 V103 M93 104 Q97 108 100 103 Q105 108 111 104"
          stroke="#1E2B2A"
          stroke-width="2.1"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- Bigotes largos finos y asimétricos -->
        <path d="M64 92 Q76 94 88 96 M61 101 Q74 101 87 102 M66 111 Q77 108 88 107" stroke="#1E2B2A" stroke-width="1.8" stroke-linecap="round" />
        <path d="M126 97 Q146 93 170 92 M127 103 Q148 102 174 103 M125 108 Q145 110 166 113" stroke="#1E2B2A" stroke-width="1.8" stroke-linecap="round" />

        <!-- Cejas finas -->
        <g class="pet-brows">
          <path d="M90 66 Q96 63 102 65" stroke="#1E2B2A" stroke-width="2" stroke-linecap="round" />
          <path d="M120 65 Q127 62 135 66" stroke="#1E2B2A" stroke-width="2" stroke-linecap="round" />
        </g>

        <!-- Ojos felinos almendrados con iris ámbar -->
        <g class="pet-eye" data-cx="96" data-cy="78">
          <path d="M88 78 Q96 70 104 78 Q96 86 88 78 Z" fill="#F2C55C" stroke="#1E2B2A" stroke-width="2" stroke-linejoin="round" />
          <g class="pet-pupil">
            <ellipse cx="95.5" cy="78" rx="2.6" ry="4.6" fill="#1E2B2A" />
            <circle cx="97" cy="76.2" r="1.1" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="96" cy="78" rx="9" ry="7.5" fill="#36444B" />
          <path class="pet-sleep-arc" d="M89 79 Q96 84 103 79" stroke="#FFF6E9" stroke-width="2.1" stroke-linecap="round" />
        </g>

        <g class="pet-eye" data-cx="127" data-cy="79">
          <path d="M118 79 Q127 70 136 79 Q127 87 118 79 Z" fill="#F2C55C" stroke="#1E2B2A" stroke-width="2" stroke-linejoin="round" />
          <g class="pet-pupil">
            <ellipse cx="126.5" cy="79" rx="2.8" ry="4.9" fill="#1E2B2A" />
            <circle cx="128" cy="77" r="1.2" fill="#FFFDF8" />
          </g>
          <ellipse class="pet-lid" cx="127" cy="79" rx="10" ry="8" fill="#36444B" />
          <path class="pet-sleep-arc" d="M119 80 Q127 85 135 80" stroke="#FFF6E9" stroke-width="2.1" stroke-linecap="round" />
        </g>

        <!-- Gafas editoriales finas modo senior -->
        <g class="pet-glasses">
          <circle cx="96" cy="78" r="10.5" fill="#CDB8FF" fill-opacity="0.22" stroke="#FFD36E" stroke-width="2.3" />
          <circle cx="127" cy="79" r="11.2" fill="#CDB8FF" fill-opacity="0.22" stroke="#FFD36E" stroke-width="2.3" />
          <path d="M106.5 78 Q111 75.5 115.8 78.5" stroke="#FFD36E" stroke-width="2.2" stroke-linecap="round" />
          <path d="M138.2 77 L154 71" stroke="#FFD36E" stroke-width="2.1" stroke-linecap="round" />
        </g>
      </g>

      <!-- Zzz modo dormido -->
      <g class="pet-zzz" fill="#FFD36E" font-family="'Bricolage Grotesque', sans-serif" font-weight="800">
        <text class="zzz-1" x="186" y="54" font-size="14">z</text>
        <text class="zzz-2" x="200" y="39" font-size="18">Z</text>
        <text class="zzz-3" x="216" y="25" font-size="22">Z</text>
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
        stroke-width="2.4"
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
        stroke-width="2.2"
        stroke-linejoin="round"
      />
    </svg>
  `;
}

export function createYarnSVG(size = 34) {
  return `
    <svg viewBox="0 0 48 48" width="${size}" height="${size}" fill="none" aria-hidden="true">
      <circle cx="22" cy="24" r="15" fill="#CDB8FF" stroke="#1E2B2A" stroke-width="2.4" />
      <path d="M12 16 Q22 22 33 17 M9 25 Q22 30 36 25 M13 33 Q24 35 32 32" stroke="#1E2B2A" stroke-width="2" stroke-linecap="round" />
      <path d="M35 31 C40 33 43 39 38 42" stroke="#1E2B2A" stroke-width="2.2" stroke-linecap="round" />
    </svg>
  `;
}

export function mountPetPlaceholders(root = document) {
  root.querySelectorAll('[data-pet]').forEach((el) => {
    const kind = el.dataset.pet;
    const tag = el.dataset.tag || '?';
    const sleeping = el.dataset.sleeping === 'true';
    const size = parseInt(el.dataset.size || '250', 10);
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
