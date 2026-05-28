# cvm-2 — Next.js + DDD scaffold

Plantilla de **Next.js 16 (App Router) + React 19 + TypeScript** estructurada bajo **Domain-Driven Design**. El proyecto arranca con el _shared kernel_ listo y `src/modules/` vacío, esperando el primer _bounded context_.

## Stack

- **Next.js 16** (App Router, Turbopack por defecto)
- **React 19**
- **TypeScript 5** (strict)
- **Tailwind CSS v4** + **shadcn/ui** (preset Radix · Nova)
- **lucide-react** para iconos
- **Vitest** + **Testing Library** (jsdom)
- **ESLint** (flat config Next) + **Prettier** + `prettier-plugin-tailwindcss`

## Scripts

```bash
npm install         # instalar dependencias
npm run dev         # http://localhost:3000
npm run build       # build de producción
npm start           # servir el build
npm run test        # corre Vitest (modo CI)
npm run test:watch  # Vitest en modo watch
npm run test:ui     # Vitest UI
npm run lint        # ESLint
npm run lint:fix    # ESLint --fix
npm run format      # Prettier --write
npm run format:check
```

## Arquitectura DDD

```
src/
├── app/                       # Next.js App Router (entrypoint de Presentation)
│   ├── layout.tsx             # RootLayout
│   ├── page.tsx               # Placeholder inicial
│   └── globals.css            # Tailwind v4 + tokens shadcn (Radix Nova)
│
├── components/ui/             # Primitivas shadcn/ui (vacío hasta `npx shadcn add …`)
├── lib/utils.ts               # cn() helper
│
├── shared/                    # Shared kernel — reutilizable entre bounded contexts
│   ├── domain/
│   │   ├── Entity.ts          # Identidad por id
│   │   ├── ValueObject.ts     # Igualdad por valor
│   │   ├── UniqueEntityId.ts  # VO basado en crypto.randomUUID()
│   │   └── DomainError.ts     # Base para errores de dominio
│   └── application/
│       └── Result.ts          # Result<T,E> + helpers ok() / err()
│
└── modules/                   # Bounded contexts (vacío — crea el primero aquí)
```

### Reglas de dependencia

```
Presentation ──▶ Application ──▶ Domain ◀── Infrastructure
```

- **Domain** no importa de NINGUNA otra capa.
- **Application** solo conoce interfaces de Domain.
- **Infrastructure** implementa interfaces de Domain.
- **Presentation** consume Application; conoce Infrastructure solo en el provider (DI).

### Errores como valores

Los casos de uso devuelven `Result<T, E>` en vez de lanzar excepciones. La UI inspecciona `result.ok` y muestra `result.error.message` si falla — alineado con DDD y evita try/catch dispersos.

## Cómo añadir un nuevo bounded context

Crea esta estructura dentro de `src/modules/<context>/`:

```
src/modules/<context>/
├── domain/
│   ├── entities/         <-- Entity con id de tipo VO
│   ├── value-objects/    <-- ValueObject<Props> con factory Result-based
│   ├── repositories/     <-- INTERFACE pura
│   └── errors/           <-- extends DomainError
├── application/
│   ├── use-cases/        <-- class UseCase { constructor(repo); execute(input) }
│   └── dto/              <-- DTO plano serializable + toDTO/fromDTO
├── infrastructure/
│   └── repositories/     <-- implements <Context>Repository
└── presentation/
    ├── providers/        <-- Context + useMemo con use cases
    ├── hooks/            <-- useContainer + use<Context>
    └── components/
```

Y registra el `<Provider>` correspondiente en `src/app/layout.tsx` si el contexto necesita estado compartido en cliente.

## Testing

Los tests viven **co-localizados** junto al código (`Foo.ts` ↔ `Foo.test.ts`). Vitest los descubre por glob `src/**/*.{test,spec}.{ts,tsx}`.

- **Domain**: tests puros sobre invariantes y comportamiento.
- **Application**: tests con un `InMemoryRepository` falso para no depender de Infrastructure.
- **Infrastructure**: tests con jsdom (`window.localStorage` real del entorno de test).

## Migrar a backend más adelante

Crea un `Http<Context>Repository implements <Context>Repository` en `src/modules/<context>/infrastructure/repositories/` y reemplaza la instancia dentro del provider. Domain y Application no se tocan.
