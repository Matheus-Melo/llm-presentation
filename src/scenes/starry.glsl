#version 300 es
precision highp float;

#include "@motion-canvas/core/shaders/common.glsl"

float hash(vec2 p){
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
}

float star(vec2 uv, float flare){
    float d = length(uv);
    float m = 0.02 / d;

    float rays = max(0.0, 1.0 - abs(uv.x * uv.y * 1000.0));
    m += rays * flare;

    m *= smoothstep(1.0, 0.2, d);
    return m;
}

void main() {
    vec2 uv = sourceUV * 2.0 - 1.0;
    vec3 col = vec3(0.0); // true black space

    float time = time;

    for(float i = 0.0; i < 3.0; i++){
        vec2 grid = floor(uv * (200.0 + i*200.0));
        vec2 id = grid;
        float n = hash(id);

        if(n > 0.996){
            vec2 pos = fract(uv * (200.0 + i*200.0)) - 0.5;
            float size = mix(0.5, 1.5, hash(id+1.0));
            float flare = mix(0.2, 0.8, hash(id+2.0));

            float s = star(pos * size, flare);

            float twinkle = sin(time * 3.0 + hash(id)*10.0)*0.5+0.5;
            s *= mix(0.6,1.2,twinkle);

            col += vec3(s);
        }
    }

    outColor = vec4(col,1.0);
}