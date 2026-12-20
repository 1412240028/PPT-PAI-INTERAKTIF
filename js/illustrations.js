// Crisp, friendly custom inline SVG illustrations for the 8 prayer postures
// Drawn in a cohesive flat picture-book style (Indonesian Muslim boy with peci & emerald koko)

const Illustrations = {
  // Base shared colors
  palette: {
    skin: '#F6C69F',
    skinDark: '#E3A77C',
    peci: '#1E293B',
    shirt: '#0F8B6D',
    shirtLight: '#14B8A6',
    sarung: '#0A634D',
    sarungStripe: '#F59E0B',
    mat: '#F59E0B',
    matInner: '#FEF3C7',
    bg: '#E2F5EE',
    shadow: 'rgba(15, 139, 109, 0.14)'
  },

  prayerPose(key) {
    const p = this.palette;
    const mat = `
      <ellipse cx="120" cy="182" rx="88" ry="12" fill="${p.shadow}"/>
      <path d="M40 176 L200 176 L190 184 L50 184 Z" fill="${p.mat}"/>
      <path d="M46 177.5 L194 177.5 L188 182.5 L52 182.5 Z" fill="${p.matInner}" opacity="0.55"/>
    `;

    const poses = {
      takbir: `
        <svg viewBox="0 0 240 205" class="pose-svg" aria-label="Berdiri dan Takbiratul Ihram">
          <circle cx="120" cy="96" r="78" fill="#D1FAE5" opacity="0.6"/>
          ${mat}
          <!-- Legs / Sarung -->
          <rect x="97" y="114" width="46" height="58" rx="10" fill="${p.sarung}"/>
          <line x1="97" y1="142" x2="143" y2="142" stroke="${p.sarungStripe}" stroke-width="4" opacity="0.6"/>
          <line x1="120" y1="114" x2="120" y2="172" stroke="#0F2642" stroke-width="2" opacity="0.4"/>
          <!-- Feet -->
          <ellipse cx="109" cy="175" rx="10" ry="5" fill="${p.skin}"/>
          <ellipse cx="131" cy="175" rx="10" ry="5" fill="${p.skin}"/>
          <!-- Torso -->
          <rect x="93" y="66" width="54" height="52" rx="16" fill="${p.shirt}"/>
          <path d="M114 66 L126 66 L123 86 L117 86 Z" fill="${p.shirtLight}"/>
          <!-- Raised arms (Takbir) -->
          <path d="M96 76 C76 74 70 62 74 48" stroke="${p.shirt}" stroke-width="15" stroke-linecap="round" fill="none"/>
          <path d="M144 76 C164 74 170 62 166 48" stroke="${p.shirt}" stroke-width="15" stroke-linecap="round" fill="none"/>
          <!-- Hands -->
          <ellipse cx="74" cy="44" rx="8" ry="10" fill="${p.skin}" transform="rotate(-12 74 44)"/>
          <ellipse cx="166" cy="44" rx="8" ry="10" fill="${p.skin}" transform="rotate(12 166 44)"/>
          <!-- Neck & Head -->
          <rect x="113" y="54" width="14" height="15" rx="5" fill="${p.skinDark}"/>
          <circle cx="120" cy="40" r="21" fill="${p.skin}"/>
          <!-- Smile & Eyes -->
          <circle cx="112" cy="40" r="2.5" fill="#1E293B"/>
          <circle cx="128" cy="40" r="2.5" fill="#1E293B"/>
          <path d="M114 48 Q120 53 126 48" stroke="#9A4E33" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <!-- Peci -->
          <path d="M99 30 Q120 12 141 30 L141 33 L99 33 Z" fill="${p.peci}"/>
          <path d="M100 31 L140 31" stroke="#F59E0B" stroke-width="2" opacity="0.7"/>
          <!-- Sparkles -->
          <circle cx="52" cy="36" r="4" fill="#F59E0B"/>
          <circle cx="188" cy="38" r="4" fill="#0F8B6D"/>
        </svg>`,

      rukuk: `
        <svg viewBox="0 0 240 205" class="pose-svg" aria-label="Rukuk">
          <circle cx="120" cy="96" r="78" fill="#E2F5EE" opacity="0.8"/>
          ${mat}
          <!-- Legs (side view, straight) -->
          <rect x="128" y="106" width="24" height="66" rx="9" fill="${p.sarung}"/>
          <line x1="128" y1="138" x2="152" y2="138" stroke="${p.sarungStripe}" stroke-width="4" opacity="0.6"/>
          <ellipse cx="136" cy="175" rx="14" ry="5.5" fill="${p.skin}"/>
          <!-- Bent flat back torso -->
          <path d="M74 88 L142 88 C154 88 156 108 144 114 L82 110 C68 109 64 88 74 88 Z" fill="${p.shirt}"/>
          <!-- Arm straight down holding knee -->
          <path d="M94 98 L128 122" stroke="${p.shirtLight}" stroke-width="14" stroke-linecap="round"/>
          <circle cx="130" cy="124" r="7.5" fill="${p.skin}"/>
          <!-- Head looking down calmly -->
          <circle cx="66" cy="98" r="19" fill="${p.skin}"/>
          <path d="M51 86 Q68 70 81 90 L76 96 L48 92 Z" fill="${p.peci}"/>
          <circle cx="58" cy="100" r="2.3" fill="#1E293B"/>
          <path d="M58 107 Q63 110 67 107" stroke="#9A4E33" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Flat back angle cue -->
          <path d="M78 72 L144 72" stroke="#0F8B6D" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
        </svg>`,

      itidal: `
        <svg viewBox="0 0 240 205" class="pose-svg" aria-label="I'tidal berdiri tegak">
          <circle cx="120" cy="96" r="78" fill="#FEF3C7" opacity="0.7"/>
          ${mat}
          <!-- Legs -->
          <rect x="97" y="114" width="46" height="58" rx="10" fill="${p.sarung}"/>
          <line x1="97" y1="142" x2="143" y2="142" stroke="${p.sarungStripe}" stroke-width="4" opacity="0.6"/>
          <ellipse cx="109" cy="175" rx="10" ry="5" fill="${p.skin}"/>
          <ellipse cx="131" cy="175" rx="10" ry="5" fill="${p.skin}"/>
          <!-- Torso -->
          <rect x="93" y="66" width="54" height="52" rx="16" fill="${p.shirt}"/>
          <!-- Arms relaxed at sides -->
          <path d="M92 78 L86 116" stroke="${p.shirt}" stroke-width="14" stroke-linecap="round"/>
          <path d="M148 78 L154 116" stroke="${p.shirt}" stroke-width="14" stroke-linecap="round"/>
          <circle cx="86" cy="120" r="7" fill="${p.skin}"/>
          <circle cx="154" cy="120" r="7" fill="${p.skin}"/>
          <!-- Head -->
          <rect x="113" y="54" width="14" height="15" rx="5" fill="${p.skinDark}"/>
          <circle cx="120" cy="40" r="21" fill="${p.skin}"/>
          <circle cx="112" cy="40" r="2.5" fill="#1E293B"/>
          <circle cx="128" cy="40" r="2.5" fill="#1E293B"/>
          <path d="M114 48 Q120 53 126 48" stroke="#9A4E33" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M99 30 Q120 12 141 30 L141 33 L99 33 Z" fill="${p.peci}"/>
          <!-- Upward arrow cue -->
          <path d="M178 122 L178 72 M170 80 L178 70 L186 80" stroke="#F59E0B" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,

      sujud1: `
        <svg viewBox="0 0 240 205" class="pose-svg" aria-label="Sujud">
          <circle cx="120" cy="108" r="74" fill="#D1FAE5" opacity="0.65"/>
          ${mat}
          <!-- Knees & lower legs tucked -->
          <path d="M150 172 L182 172 C190 172 190 156 178 152 L144 134 C132 130 126 150 138 164 Z" fill="${p.sarung}"/>
          <!-- Foot tip -->
          <ellipse cx="186" cy="171" rx="6" ry="8" fill="${p.skin}"/>
          <!-- Curved back torso down toward floor -->
          <path d="M96 156 C100 116 146 106 164 134 L144 150 C130 144 114 150 108 166 Z" fill="${p.shirt}"/>
          <!-- Arm forward with palm on floor -->
          <path d="M106 138 L86 168 L68 171" stroke="${p.shirtLight}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <ellipse cx="64" cy="172" rx="10" ry="5" fill="${p.skin}"/>
          <!-- Head touching floor -->
          <circle cx="84" cy="160" r="18" fill="${p.skin}"/>
          <path d="M74 143 Q96 140 102 158 L84 158 Z" fill="${p.peci}"/>
          <!-- Peaceful closed eye -->
          <path d="M76 164 Q80 166 84 164" stroke="#1E293B" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Soft glow above -->
          <circle cx="84" cy="116" r="4" fill="#10B981" opacity="0.7"/>
          <circle cx="102" cy="100" r="3" fill="#F59E0B" opacity="0.8"/>
        </svg>`,

      duduk_antara: `
        <svg viewBox="0 0 240 205" class="pose-svg" aria-label="Duduk di antara dua sujud">
          <circle cx="120" cy="102" r="76" fill="#FEF3C7" opacity="0.75"/>
          ${mat}
          <!-- Sitting legs folded neatly -->
          <path d="M84 158 L156 158 C166 158 168 173 156 173 L92 173 C78 173 76 158 84 158 Z" fill="${p.sarung}"/>
          <ellipse cx="160" cy="168" rx="8" ry="6" fill="${p.skin}"/>
          <!-- Upright torso -->
          <path d="M104 92 L144 92 C154 92 158 110 156 158 L108 158 C100 130 98 106 104 92 Z" fill="${p.shirt}"/>
          <!-- Arm resting gently on thigh -->
          <path d="M126 106 L118 138 L92 150" stroke="${p.shirtLight}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <ellipse cx="88" cy="152" rx="8.5" ry="5" fill="${p.skin}"/>
          <!-- Head -->
          <circle cx="120" cy="68" r="21" fill="${p.skin}"/>
          <path d="M100 58 Q120 40 140 58 L140 62 L100 62 Z" fill="${p.peci}"/>
          <circle cx="112" cy="69" r="2.4" fill="#1E293B"/>
          <path d="M108 77 Q114 81 119 77" stroke="#9A4E33" stroke-width="2" fill="none" stroke-linecap="round"/>
        </svg>`,

      sujud2: null, // Reuses sujud1 with slight amber halo badge

      tahiyat: `
        <svg viewBox="0 0 240 205" class="pose-svg" aria-label="Duduk Tasyahud (Tahiyat)">
          <circle cx="120" cy="102" r="76" fill="#FEF3C7" opacity="0.7"/>
          ${mat}
          <!-- Folded legs (Tawarruk/Iftirasy friendly view) -->
          <path d="M78 158 L160 158 C170 158 170 174 156 174 L86 174 C72 174 70 158 78 158 Z" fill="${p.sarung}"/>
          <ellipse cx="164" cy="168" rx="9" ry="6" fill="${p.skin}"/>
          <!-- Upright torso -->
          <path d="M104 92 L144 92 C154 92 158 110 156 158 L108 158 C100 130 98 106 104 92 Z" fill="${p.shirt}"/>
          <!-- Arm forward with pointing index finger -->
          <path d="M126 106 L116 138 L92 146" stroke="${p.shirtLight}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <circle cx="88" cy="147" r="7" fill="${p.skin}"/>
          <!-- Pointing finger -->
          <line x1="84" y1="145" x2="72" y2="138" stroke="${p.skin}" stroke-width="4" stroke-linecap="round"/>
          <!-- Head -->
          <circle cx="120" cy="68" r="21" fill="${p.skin}"/>
          <path d="M100 58 Q120 40 140 58 L140 62 L100 62 Z" fill="${p.peci}"/>
          <circle cx="112" cy="69" r="2.4" fill="#1E293B"/>
          <path d="M108 77 Q114 81 119 77" stroke="#9A4E33" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Tiny sparkle near finger -->
          <circle cx="64" cy="132" r="4" fill="#F59E0B"/>
        </svg>`,

      salam: `
        <svg viewBox="0 0 240 205" class="pose-svg" aria-label="Salam ke kanan dan kiri">
          <circle cx="120" cy="100" r="76" fill="#D1FAE5" opacity="0.72"/>
          ${mat}
          <!-- Sitting legs -->
          <rect x="86" y="152" width="68" height="22" rx="11" fill="${p.sarung}"/>
          <line x1="88" y1="163" x2="152" y2="163" stroke="${p.sarungStripe}" stroke-width="3.5" opacity="0.6"/>
          <!-- Upright front torso -->
          <rect x="94" y="92" width="52" height="62" rx="16" fill="${p.shirt}"/>
          <path d="M114 92 L126 92 L123 114 L117 114 Z" fill="${p.shirtLight}"/>
          <!-- Hands on thighs -->
          <ellipse cx="102" cy="148" rx="9" ry="6" fill="${p.skin}"/>
          <ellipse cx="138" cy="148" rx="9" ry="6" fill="${p.skin}"/>
          <!-- Head turning smiling -->
          <circle cx="120" cy="66" r="22" fill="${p.skin}"/>
          <path d="M98 56 Q120 38 142 56 L142 60 L98 60 Z" fill="${p.peci}"/>
          <circle cx="126" cy="67" r="2.5" fill="#1E293B"/>
          <circle cx="136" cy="67" r="2.3" fill="#1E293B"/>
          <path d="M126 75 Q131 79 136 75" stroke="#9A4E33" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Left-right arrows showing turning right & left -->
          <path d="M84 66 L60 66 M68 59 L60 66 L68 73" stroke="#0F8B6D" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M156 66 L180 66 M172 59 L180 66 L172 73" stroke="#F59E0B" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`
    };

    if (key === 'sujud2') return poses.sujud1;
    return poses[key] || poses.takbir;
  },

  // Funny animated mascot illustrations for "Detektif Sholat: Sah atau Batal?"
  // Strictly 2-color palette: Emerald (#0F8B6D) + Amber (#F59E0B) + warm neutrals
  detectiveMascot(scene = 'think', mood = 'idle') {
    const p = this.palette;
    const isHappy = mood === 'happy';
    const isShock = mood === 'shock';
    const isWobble = mood === 'wrong';

    const eyes = isHappy
      ? `<path d="M98 76 Q104 68 110 76" stroke="#1E293B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
         <path d="M130 76 Q136 68 142 76" stroke="#1E293B" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
      : isShock
      ? `<circle cx="104" cy="75" r="7" fill="#fff" stroke="#1E293B" stroke-width="2.5"/>
         <circle cx="104" cy="75" r="2.8" fill="#1E293B"/>
         <circle cx="136" cy="75" r="7" fill="#fff" stroke="#1E293B" stroke-width="2.5"/>
         <circle cx="136" cy="75" r="2.8" fill="#1E293B"/>`
      : isWobble
      ? `<path d="M98 71 L108 79 M108 71 L98 79" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
         <path d="M132 71 L142 79 M142 71 L132 79" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="104" cy="76" r="4" fill="#1E293B"/>
         <circle cx="105.5" cy="74.5" r="1.4" fill="#fff"/>
         <circle cx="136" cy="76" r="4" fill="#1E293B"/>
         <circle cx="137.5" cy="74.5" r="1.4" fill="#fff"/>`;

    const mouth = isHappy
      ? `<path d="M107 90 Q120 106 133 90 Z" fill="#B45309"/>
         <path d="M111 92 Q120 96 129 92" fill="#fff"/>`
      : isShock
      ? `<ellipse cx="120" cy="95" rx="8" ry="10" fill="#B45309" stroke="#1E293B" stroke-width="2"/>`
      : isWobble
      ? `<path d="M108 95 Q114 89 120 95 Q126 101 132 95" stroke="#92400E" stroke-width="3" fill="none" stroke-linecap="round"/>`
      : `<path d="M111 92 Q120 98 129 92" stroke="#92400E" stroke-width="3" fill="none" stroke-linecap="round"/>`;

    // Funny scenario props floating around the character
    const props = {
      think: `
        <g class="mascot-prop">
          <path d="M168 38 L194 22 L196 52 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M195 52 Q204 68 192 78 Q182 88 196 98" stroke="#0F8B6D" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <circle cx="52" cy="46" r="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5"/>
          <text x="52" y="52" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="#B45309">?</text>
        </g>`,
      chat: `
        <g class="mascot-prop">
          <rect x="158" y="22" width="64" height="36" rx="14" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5"/>
          <path d="M170 58 L164 68 L182 58" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="176" cy="40" r="3.5" fill="#B45309"/>
          <circle cx="190" cy="40" r="3.5" fill="#B45309"/>
          <circle cx="204" cy="40" r="3.5" fill="#B45309"/>
        </g>`,
      sit: `
        <g class="mascot-prop">
          <rect x="46" y="138" width="46" height="10" rx="5" fill="#F59E0B"/>
          <rect x="52" y="102" width="10" height="72" rx="4" fill="#B45309"/>
          <rect x="174" y="34" width="38" height="22" rx="8" fill="#E2F5EE" stroke="#0F8B6D" stroke-width="2.5"/>
          <path d="M188 45 H198 M193 40 V50" stroke="#0F8B6D" stroke-width="3" stroke-linecap="round"/>
        </g>`,
      laugh: `
        <g class="mascot-prop">
          <rect x="30" y="32" width="46" height="26" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
          <text x="53" y="50" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="13" fill="#B45309">HA HA!</text>
          <path d="M176 48 Q192 34 206 48 L206 58 L174 58 Z" fill="#0F8B6D" stroke="#0A634D" stroke-width="2"/>
          <path d="M178 68 Q194 56 208 68 L208 76 L176 76 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
        </g>`,
      hungry: `
        <g class="mascot-prop">
          <path d="M32 132 Q44 124 38 140 Q32 152 44 146" stroke="#B45309" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M196 132 Q184 124 190 140 Q196 152 184 146" stroke="#B45309" stroke-width="3" fill="none" stroke-linecap="round"/>
          <text x="190" y="42" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="12" fill="#B45309">KRUYUK</text>
        </g>`,
      snack: `
        <g class="mascot-prop">
          <circle cx="186" cy="54" r="14" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
          <path d="M174 54 L162 44 L164 64 Z" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
          <path d="M198 54 L210 44 L208 64 Z" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
          <path d="M180 49 Q186 54 192 49" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        </g>`,
      car: `
        <g class="mascot-prop">
          <rect x="26" y="34" width="60" height="24" rx="10" fill="#E2F5EE" stroke="#0F8B6D" stroke-width="2.5"/>
          <circle cx="42" cy="60" r="7" fill="#0A634D"/>
          <circle cx="72" cy="60" r="7" fill="#0A634D"/>
          <path d="M174 36 L206 36 M198 28 L206 36 L198 44" stroke="#0F8B6D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>`,
      oops: `
        <g class="mascot-prop">
          <rect x="166" y="26" width="54" height="34" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5"/>
          <text x="193" y="49" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="#B45309">2 → 1?</text>
          <circle cx="46" cy="48" r="11" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5"/>
          <text x="46" y="54" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="#B45309">!</text>
        </g>`
    };

    return `
      <svg viewBox="0 0 240 190" class="mascot-svg mood-${mood}" aria-label="Karakter Detektif Sholat">
        <circle cx="120" cy="98" r="78" fill="${isShock ? '#FEF3C7' : '#E2F5EE'}" opacity="0.88"/>
        <ellipse cx="120" cy="172" rx="68" ry="10" fill="rgba(15,139,109,0.14)"/>
        <!-- Body -->
        <rect x="84" y="114" width="72" height="54" rx="22" fill="${p.shirt}"/>
        <path d="M112 114 H128 L124 142 H116 Z" fill="${p.shirtLight}"/>
        <!-- Detective Collar / Tie in Amber -->
        <path d="M120 116 L112 132 L120 144 L128 132 Z" fill="${p.mat}"/>
        <!-- Cute waving / reacting arms -->
        <path d="M84 128 Q62 ${isHappy ? 96 : 138} ${isHappy ? 58 : 74} ${isHappy ? 86 : 154}" stroke="${p.shirt}" stroke-width="15" stroke-linecap="round" fill="none"/>
        <path d="M156 128 Q178 ${isHappy ? 96 : 138} ${isHappy ? 182 : 166} ${isHappy ? 86 : 154}" stroke="${p.shirt}" stroke-width="15" stroke-linecap="round" fill="none"/>
        <!-- Head -->
        <circle cx="120" cy="78" r="34" fill="${p.skin}"/>
        <!-- Rosy cheeks -->
        <circle cx="96" cy="88" r="5" fill="#F59E0B" opacity="0.32"/>
        <circle cx="144" cy="88" r="5" fill="#F59E0B" opacity="0.32"/>
        ${eyes}
        ${mouth}
        <!-- Peci with Amber Detective Stripe -->
        <path d="M87 64 Q120 34 153 64 L153 68 L87 68 Z" fill="#0A634D"/>
        <rect x="87" y="61" width="66" height="5" rx="2" fill="#F59E0B"/>
        <!-- Magnifying glass badge on peci -->
        <circle cx="120" cy="52" r="5" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
        ${props[scene] || props.think}
      </svg>`;
  }
};
