import logoImage from "@assets/generated_images/Modern_software_company_logo_fb2f5fc5.png"

interface LogoProps {
  collapsed?: boolean
}

export function Logo({ collapsed = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3 p-4">
      <img 
        src={logoImage} 
        alt="Dashboard Logo" 
        className="h-8 w-8 object-contain"
        data-testid="img-logo"
      />
      {!collapsed && (
        <span 
          className="text-xl font-semibold text-foreground"
          data-testid="text-logo-title"
        >
          Analytics
        </span>
      )}
    </div>
  )
}