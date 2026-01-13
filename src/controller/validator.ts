export function validate(output: string) {
  if (!output) {
    throw new Error("AI output is empty");
  }

  if (output.includes("<div")) {
    throw new Error("Invalid output: <div> is not allowed");
  }

  if (output.includes("style=")) {
    throw new Error("Inline styles are forbidden");
  }
}
