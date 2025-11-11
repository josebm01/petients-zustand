export const Error = ({ children }: { children: React.ReactNode }) => {
  return (
    <p className="text-center  text-red-500 font-bold p-2 text-sm">*{ children }</p>
  )
}
