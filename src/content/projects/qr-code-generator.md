---
title: QR Code Generator
shortTitle: QR Code Generator
summary: "A three-person university coursework project that constructs Version 1 and 2 QR codes from the specification, with a Flask interface for custom colours, module shapes, and output sizing."
cardText: "Builds QR codes from the specification, with custom colours and shapes."
seoTitle: "QR Code Generator in Python and Flask"
seoDescription: "A three-person Python coursework project implementing Version 1 and 2 QR encoding, matrix construction, masking, and a customisable Flask interface."
year: "2025"
type: "University group coursework"
role: "Team developer"
featured: true
order: 7
draft: false
accent: "#47a98b"
technologies:
  - Python
  - Flask
  - Pillow
  - reedsolo
  - HTML
  - CSS
cover: ../../assets/projects/project_two.png
coverFit: contain
repoUrl: https://github.com/gabrieldorosh/QR-Code-Generator
---

## Brief

This was coursework for the Programming in Python module at the University of Reading. It was a group project with Joao Sousa and Jonathan Cronin, and we share the credit.

We wrote the encoding, matrix construction, masking and format information ourselves, without using an existing QR package. It supports QR Versions 1 and 2 in ISO-8859-1 Byte Mode, with Level-L error correction.

## Implementation

Input is encoded in ISO-8859-1 Byte Mode. Versions 1-L and 2-L have 19 and 34 data codewords, which leaves room for 17 and 32 bytes of input once the encoding overhead is included. `reedsolo` generates the Reed-Solomon error-correction codewords.

The QR matrix is stored as Python lists. We place the finder, alignment, timing, dark and format modules around the encoded data, score all eight standard mask patterns, and use the one with the lowest penalty.

Flask handles the form and Pillow draws the finished code as a PNG. You can choose the foreground and background colours, square or circular modules and the pixel size, and there's an optional slideshow of each construction stage.

## Testing

The repository includes a `Hello World` example, with images showing pattern placement, data placement, masking and format information. It doesn't have automated tests yet.

There's also a known bug at the size limits. The interface accepts up to 34 bytes, but it confuses the number of data codewords with the input capacity. Inputs of 18–19 bytes should use Version 2, and 33–34 bytes are too long for either version, and it doesn't handle those cases correctly.

## Outcome

We finished with a working Flask demo that builds Version 1 and 2 QR codes from scratch. Building each stage taught me how the bitstream, error correction, mask and final matrix depend on each other.

Before adding larger versions or other encoding modes, I'd fix the size limits, add automated tests against reference codes, and check the output with real scanners.
