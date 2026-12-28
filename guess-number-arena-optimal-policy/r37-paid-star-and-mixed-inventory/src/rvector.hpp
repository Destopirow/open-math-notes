struct BV{alignas(64) unsigned char d[64]{};string q;};__m512i maps[4];
inline __m512i lookup(__m512i i){auto lo=_mm512_permutex2var_epi8(maps[0],i,maps[1]), hi=_mm512_permutex2var_epi8(maps[2],i,maps[3]);return _mm512_mask_blend_epi8(_mm512_movepi8_mask(i),lo,hi);}
