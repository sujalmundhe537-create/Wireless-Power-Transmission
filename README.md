# ⚡ Wireless Power Transmission Model

This working model lights an LED using energy carried through the air by an oscillating magnetic field, with no wires to the load.

🌐 **Project website:** https://sujalmundhe537-create.github.io/Wireless-Power-Transmission/

![Prototype](assets/images/prototype-angle.jpg)

## About
A 9 V battery powers a single-transistor oscillator (slayer exciter / mini Tesla coil). It drives a **primary coil** (a few turns of thick wire) wrapped around a **secondary coil** (hundreds of turns of thin enamelled copper wire). The circuit self-oscillates at high frequency and builds up a strong alternating electromagnetic field, which transfers energy wirelessly and lights the LED.

## Working Principle
- **Faraday's law of electromagnetic induction:** ε = −N · dΦ/dt. A changing magnetic flux induces a voltage in a coil.
- **Resonance:** f₀ = 1 / (2π√(LC)). The coil oscillates at its natural frequency, so energy builds up efficiently.

1. Pressing the button connects the 9 V battery, and the base resistor turns the transistor ON.
2. Current flows through the primary coil and creates a magnetic field.
3. The voltage induced in the secondary feeds back to the transistor base and switches it OFF/ON, so the circuit oscillates.
4. The alternating field transfers energy through the air and the LED glows.

## Components
| Component | Specification | Qty |
|---|---|---|
| Battery | 9 V + snap connector | 1 |
| NPN transistor | e.g. 2N2222 / BC547 / 2N3904 | 1 |
| Resistor | Base bias (≈10 kΩ – 22 kΩ) | 1–2 |
| LED | 5 mm red | 1 |
| Push button | Tactile switch | 1 |
| Enamelled copper wire | Thin gauge (secondary coil) | — |
| Insulated wire | Thick (primary coil, 2–3 turns) | — |
| Coil former | PVC / cardboard tube | 1 |
| PCB + base board | — | 1 |

## Demo
▶ [Watch the demo video](assets/video/demo.mp4)

| | |
|---|---|
| ![Soldering](assets/images/soldering.jpg) | ![Assembly](assets/images/assembly-2.jpg) |

## Applications
Wireless phone chargers (Qi), EV charging pads, medical implants, electric toothbrushes, RFID/NFC cards, robotics.

## Team Tech Titans
| # | Member |
|---|---|
| 1 | Sujal Mundhe |
| 2 | Aditya Kasar |
| 3 | Rohit Revgade |
| 4 | Swaham Gade |

**Project Guide:** Kiran Wakchaure Sir

Built at the makerspace by following a YouTube tutorial.
