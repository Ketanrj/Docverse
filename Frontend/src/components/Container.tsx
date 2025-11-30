type Props = {
  children: React.ReactNode;
}

function Container({ children }: Props) {
  return (
    <div className="flex w-screen h-screen items-center justify-center bg-gray-50 text-gray-800 font-satoshi">
      <div className="w-full max-w-md">{children}</div>
    </div>
  )
}

export default Container
