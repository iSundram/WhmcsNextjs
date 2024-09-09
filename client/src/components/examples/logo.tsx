import { Logo } from '../logo'

export default function LogoExample() {
  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-semibold mb-2">Logo Examples</h3>
      
      <div className="border rounded-md p-4">
        <p className="text-sm text-muted-foreground mb-2">Expanded Logo</p>
        <Logo collapsed={false} />
      </div>
      
      <div className="border rounded-md p-4">
        <p className="text-sm text-muted-foreground mb-2">Collapsed Logo</p>
        <Logo collapsed={true} />
      </div>
    </div>
  )
}