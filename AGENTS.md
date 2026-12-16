# Projektbeskrivelse

Byg Alex Manshads eksamensportfolio som en komplet, responsiv hjemmeside ud fra den færdige Figma-prototype. Codex står for at inspicere designet, skrive koden direkte i projektet og teste siden i browseren.

- Forsiden har profilintro, udvalgte projekter, Om mig og Kontakt.
- Implementér de dedikerede Om mig- og Kontakt-sider samt casesiderne **Modern Classic Menswear**, **Familietid** og **BilligStyling**.
- Brug opgavebeskrivelsen til at kontrollere eksamenskrav, når den er tilgængelig. Bevar Alex’ egne tekster fra Figma.

# Teknologi og projektstruktur

- Byg videre på `index.html` og `style.css` i projektroden. Brug semantisk HTML, fælles CSS og vanilla JavaScript til de interaktioner, der kræver det.
- Læg undersidernes HTML-filer i projektroden og billeder, video og eventuelle lokale fonte i `assets/`. Brug relative stier.
- Hold projektet enkelt. Undgå frameworks, backend og unødvendige biblioteker.

# Figma

- Brug [Eksamens Projektopgave – Hi fi prototype Udkast](https://www.figma.com/design/IzejT8IhBU19nwU6qjdvv5/Eksamens-Projektopgave?node-id=43-204) som designreference. Inspicér de relevante desktop- og mobilframes samt prototypens klikforbindelser via Figma MCP.
- Aflæs layout, typografi, farver, afstande og billedbeskæringer fra Figma. Brug det godkendte portræt og projektmateriale fra Figma eller projektets egne filer. Bevar portrættets udsnit med håret synligt og BilligStylings lodrette format.
- Tilpas layoutet til bredderne mellem de viste Figma-frames. Bevar Figma-filen som reference, og indhent Alex’ godkendelse før ændringer af selve designet.

# Navigation og interaktioner

- På desktopforsiden fører **Projekter**, **Om mig** og **Kontakt** til deres respektive sektioner på forsiden. Genskab topmenuens hover-understregning og projektkortenes pilanimation fra prototypen.
- På mobil starter burgermenuen lukket, animerer mellem burger og kryds og kan lukkes igen. **Projekter** fører til projekterne på forsiden. **Om mig** og **Kontakt** åbner deres dedikerede sider direkte. Brug samme menu på mobilforsiden, casesiderne, Om mig og Kontakt.
- Projektkort åbner deres respektive cases. Følg prototypens klikmål for logo, tilbageknapper og **Skriv til mig**. På den dedikerede kontaktside skal **Skriv til mig** åbne en ny mail med den korrekte modtager udfyldt.
- Sørg for tastaturbetjening, synligt fokus, meningsfulde alt-tekster og korrekt `aria-expanded` på burgermenuknappen. Respektér brugerens indstilling for reduceret bevægelse.

# Arbejdsgang og kvalitetssikring

- Læs de eksisterende filer før ændringer. Udfør det aftalte arbejde direkte i projektet, og træf små, reversible beslutninger undervejs. Bed Alex afklare væsentlige afvigelser fra Figma eller opgavebeskrivelsen. Fortsæt arbejdet på de dele, du kan udføre.
- Åbn hjemmesiden i browseren og sammenlign desktop og mobil med Figma. Tjek også en mellembredde for vandret scroll, overlap og beskæring.
- Klik gennem navigationen fra forsiden, undersiderne og casesiderne. Tjek menuens åbne og lukkede tilstand, knapper, billeder og links. Rapportér kort på dansk, hvilke filer der er ændret, og hvilke tests der faktisk er gennemført.
- Indhent Alex’ godkendelse før commit, push eller publicering.