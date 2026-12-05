uniform float maxRange;
uniform float minRange;
uniform float gradientY;
uniform vec4 mask;
uniform vec2 maskTolerance;
uniform sampler2D gradient;

float invMix(float edge0, float edge1, float x) {
    return ((x - edge0) / (edge1 - edge0));
}

void mainImage(
    const in vec4 inputColor,
    const in vec2 uv,
    const in float depth,
    out vec4 outputColor
) {
    float d = -getViewZ(depth);
    float c = invMix(minRange, maxRange, d);
    float t = clamp(c, 0.0, 1.0);

    vec4 color = texture2D(gradient, vec2(t, gradientY));
    vec3 gu = mix(inputColor.rgb, color.rgb, color.a);
    float dt = length(inputColor - mask);
    float i = clamp(invMix(maskTolerance.x, maskTolerance.y, dt), 0.0, 1.0);
    //mix(inputColor, colorEnd, t);
    outputColor = mix(vec4(gu, 1.0), inputColor, i);
    //outputColor = colorEnd;
}
