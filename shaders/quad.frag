#version 330
in vec2 TexCoords;

out vec4 FragColor;

uniform sampler2D texture_buffer;

void main() {
	float ao = texture(texture_buffer, TexCoords).r;
	FragColor = vec4(vec3(ao),1.0);
}
