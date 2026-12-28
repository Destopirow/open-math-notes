#pragma once
#if defined(__AVX512VBMI__) && defined(__AVX512BITALG__) && defined(__AVX512BW__) && !defined(R37_SCALAR)
#include <immintrin.h>
#else
// Portable byte-lane emulation. No native 512-bit type, aliasing or endian assumption.
#include <cstdint>
#include <cstring>
struct alignas(64) __m512i { unsigned char x[64]{}; };struct __m256i{unsigned char x[32]{};};
inline __m512i _mm512_load_si512(const void *p){__m512i z;memcpy(z.x,p,64);return z;}inline void _mm512_store_si512(void*p,__m512i z){memcpy(p,z.x,64);}
inline __m512i _mm512_or_si512(__m512i a,__m512i b){for(int j=0;j<64;j++)a.x[j]|=b.x[j];return a;}inline __m512i _mm512_andnot_si512(__m512i a,__m512i b){for(int j=0;j<64;j++)a.x[j]=~a.x[j]&b.x[j];return a;}
inline __m512i _mm512_setzero_si512(){return{};}inline __m512i _mm512_set1_epi8(int a){__m512i z;memset(z.x,a,64);return z;}
inline uint16_t get16(const __m512i&z,int j){uint16_t a;memcpy(&a,z.x+2*j,2);return a;}inline void put16(__m512i&z,int j,int v){uint16_t a=v;memcpy(z.x+2*j,&a,2);}inline __m512i _mm512_set1_epi16(int v){__m512i z;for(int j=0;j<32;j++)put16(z,j,v);return z;}
inline __m512i _mm512_sub_epi16(__m512i a,__m512i b){for(int j=0;j<32;j++)put16(a,j,get16(a,j)-get16(b,j));return a;}inline __m512i _mm512_add_epi16(__m512i a,__m512i b){for(int j=0;j<32;j++)put16(a,j,get16(a,j)+get16(b,j));return a;}inline __m512i _mm512_slli_epi16(__m512i a,int f){for(int j=0;j<32;j++)put16(a,j,get16(a,j)<<f);return a;}inline __m512i _mm512_popcnt_epi16(__m512i a){for(int j=0;j<32;j++)put16(a,j,__builtin_popcount(get16(a,j)));return a;}
inline __m256i _mm512_cvtepi16_epi8(__m512i a){__m256i z;for(int j=0;j<32;j++)z.x[j]=get16(a,j);return z;}inline __m512i _mm512_castsi256_si512(__m256i a){__m512i z;memcpy(z.x,a.x,32);return z;}inline __m512i _mm512_inserti64x4(__m512i a,__m256i b,int lane){memcpy(a.x+lane*32,b.x,32);return a;}
inline uint64_t _mm512_cmpeq_epi8_mask(__m512i a,__m512i b){uint64_t m=0;for(int i=0;i<64;i++)if(a.x[i]==b.x[i])m|=uint64_t(1)<<i;return m;}inline uint64_t _mm512_movepi8_mask(__m512i a){uint64_t m=0;for(int i=0;i<64;i++)if(a.x[i]&128)m|=uint64_t(1)<<i;return m;}inline __m512i _mm512_mask_blend_epi8(uint64_t m,__m512i a,__m512i b){for(int i=0;i<64;i++)if(m>>i&1)a.x[i]=b.x[i];return a;}inline __m512i _mm512_permutex2var_epi8(__m512i a,__m512i v,__m512i b){__m512i z;for(int i=0;i<64;i++){int k=v.x[i]&127;z.x[i]=k>=64?b.x[k-64]:a.x[k];}return z;}
#endif
