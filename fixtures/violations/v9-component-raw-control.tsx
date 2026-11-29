// EXPECT: onehub/no-raw-controls
// A component that draws its own input instead of inheriting TextField (what the old 42px dev key cell did).
export function DevKeyInputThatSkipsTheBase({ value }: { value: string }) {
  return <input value={value} readOnly />;
}
