// The Now Designs: small, freestanding contact-form validator for WebAssembly.
// The browser supplies trimmed UTF-8. No network or storage access.
namespace {
unsigned char scratch[4096];
bool hasContent(const unsigned char* field, unsigned length) {
    for (unsigned i = 0; i < length; ++i)
        if (field[i] > 32) return true;
    return false;
}
bool permittedProject(const unsigned char* p, unsigned n) {
    constexpr const char* options[] = {
        "Short-form ads", "Product demos", "Social content", "Creative concepts"
    };
    for (auto option : options) {
        unsigned i = 0;
        while (i < n && option[i] && p[i] == static_cast<unsigned char>(option[i])) ++i;
        if (i == n && !option[i]) return true;
    }
    return false;
}
}

extern "C" unsigned char* get_buffer() { return scratch; }

// Bits 1–16 mark fields that need attention; zero means the brief is valid.
extern "C" unsigned validate(unsigned name, unsigned company, unsigned email,
                             unsigned project, unsigned message) {
    const unsigned fields[] = {name, company, email, project, message};
    const unsigned limit[] = {400, 400, 600, 128, 3600};
    unsigned offset = 0, bad = 0;
    for (unsigned i = 0; i < 5; ++i) {
        const auto n = fields[i];
        if (n > sizeof(scratch) - offset) return 16;
        if (n > limit[i] || !hasContent(scratch + offset, n)) bad |= 1u << i;
        if (i == 3 && !permittedProject(scratch + offset, n)) bad |= 8;
        offset += n;
    }
    return bad;
}
