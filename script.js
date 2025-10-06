// Filter cutoff envelope (3-function pattern)
filter.frequency.setValueAtTime(Tone.Frequency("C1").toFrequency(), now);
filter.frequency.linearRampToValueAtTime(Tone.Frequency("C3").toFrequency(), now + 2 * quarterNote);
filter.frequency.setValueAtTime(Tone.Frequency("C1").toFrequency(), now + 2 * quarterNote + 0.001);
