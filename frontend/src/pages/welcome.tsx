import { Button } from "@/components/ui/button"
import { FaCode, FaUsers } from "react-icons/fa6"
import { Link } from "wouter"
import ThemeToggle from "@/components/theme-toggle"
import SocialButtons from "@/components/social-buttons"

export default function WelcomePage() {
  const TEAM_MEMBERS = [
    { alias: "PitterG4", name: "Bernardo Hoffmann" },
    { alias: "Percival", name: "Gabriel Araújo" },
    { alias: "Ceci", name: "Cecília Dourado" },
    { alias: "Lucasxt", name: "Lucas Silva" },
    { alias: "Yubi", name: "Eduarda Albuquerque" },
  ]

  return (
    <div className="flex">
      <img className="h-dvh" draggable={false} src="banner.webp" />

      <div className="mx-5 flex h-dvh flex-1 flex-col py-5">
        <div className="my-auto">
          <ThemeToggle className="mb-5" />

          <h1 className="mb-3 text-base font-medium tracking-tight text-balance md:text-2xl">
            Until Then... <span className="italic">em português!</span> ✨
          </h1>

          <p className="font-serif text-xs text-muted-foreground md:text-base">
            Esta tradução foi feita com carinho por fãs, para que mais pessoas
            possam desfrutar de <span className="italic">Until Then</span> em
            nosso belíssimo português.
          </p>
          <p className="mt-2 font-serif text-xs text-muted-foreground md:text-base">
            Esperamos que te emocione tanto quanto nos emocionou!
          </p>

          <p className="mt-5 flex items-center gap-1 text-sm text-muted-foreground md:text-base">
            <span>
              <FaUsers />
            </span>
            Equipe do Projeto:
          </p>
          <ul className="mt-1 space-y-[3px] list-inside list-disc font-serif text-xs md:text-[15px]">
            {TEAM_MEMBERS.map(({ alias, name }) => (
              <li key={alias}>
                <span className="text-muted-foreground">({alias})</span> {name}
              </li>
            ))}
          </ul>

          <p className="mt-3 flex items-center gap-1 text-sm text-muted-foreground md:text-base">
            <span>
              <FaCode />
            </span>
            Instalador por:
          </p>
          <ul className="mt-1 space-y-[3px] list-inside list-disc font-serif text-xs md:text-[15px]">
            <li>
              <span className="text-muted-foreground">(flyri0)</span> Francisco
              Lyrio
            </li>
          </ul>
        </div>

        <div className="mt-auto">
          <Link to="/pick-target" asChild>
            <Button className="w-full hover:cursor-pointer md:h-16 md:text-2xl">
              Vamos lá!
            </Button>
          </Link>

          <SocialButtons className="mt-2" />
        </div>
      </div>
    </div>
  )
}
