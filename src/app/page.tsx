'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, Shield, Utensils, Scale, Users, Sword, Hammer, 
  BookOpen, Sparkles, Sun, ArrowRight, Eye, Lightbulb,
  AlertTriangle, CheckCircle, Target, BookMarked
} from 'lucide-react'

// Types
type CorrespondenceKey = 'rational' | 'irascible' | 'appetitive' | 'justice'

interface CorrespondenceData {
  soul: { title: string; description: string; icon: React.ReactNode }
  virtue: { title: string; description: string }
  city: { title: string; description: string }
  body: { part: string; color: string }
}

// Data for the triple correspondence
const correspondenceData: Record<CorrespondenceKey, CorrespondenceData> = {
  rational: {
    soul: {
      title: 'Parte Racional',
      description: 'Piensa, razona y busca la verdad. Es la parte que nos permite reflexionar, aprender y tomar decisiones sabias.',
      icon: <Brain className="w-6 h-6" />
    },
    virtue: {
      title: 'Prudencia',
      description: 'La sabiduría práctica para tomar buenas decisiones. Es saber qué es lo mejor en cada situación.'
    },
    city: {
      title: 'Gobernantes',
      description: 'Personas educadas que dirigen la ciudad usando la razón y el conocimiento, no sus caprichos personales.'
    },
    body: { part: 'Cabeza', color: 'from-blue-400 to-amber-400' }
  },
  irascible: {
    soul: {
      title: 'Parte Irascible',
      description: 'Voluntad, orgullo, valor y capacidad de defender lo justo. Es nuestra fuerza interior y determinación.',
      icon: <Shield className="w-6 h-6" />
    },
    virtue: {
      title: 'Valentía',
      description: 'El coraje para defender lo que es correcto, incluso cuando es difícil. No es ausencia de miedo, sino actuar a pesar de él.'
    },
    city: {
      title: 'Guardianes',
      description: 'Protegen la ciudad y mantienen el orden. Obedecen a los gobernantes y defienden las leyes justas.'
    },
    body: { part: 'Pecho/Corazón', color: 'from-orange-400 to-red-500' }
  },
  appetitive: {
    soul: {
      title: 'Parte Apetitiva',
      description: 'Deseos, impulsos y necesidades materiales: comer, vestirnos, tener refugio. Es la parte que busca satisfacer nuestras necesidades básicas.',
      icon: <Utensils className="w-6 h-6" />
    },
    virtue: {
      title: 'Templanza',
      description: 'El autocontrol para que los deseos no dominen nuestra vida. Saber disfrutar sin perder el equilibrio.'
    },
    city: {
      title: 'Productores',
      description: 'Agricultores, artesanos y comerciantes que cubren las necesidades materiales de toda la comunidad.'
    },
    body: { part: 'Vientre', color: 'from-green-400 to-emerald-600' }
  },
  justice: {
    soul: {
      title: 'JUSTICIA',
      description: 'La justicia NO es una parte más del alma, sino el resultado del buen funcionamiento de todo el conjunto. Hay justicia cuando cada parte cumple su función sin intentar dominar a las otras.',
      icon: <Scale className="w-6 h-6" />
    },
    virtue: {
      title: 'Armonía Total',
      description: 'Es como una orquesta: no importa qué instrumento suene más fuerte, sino que todos toquen en armonía. La justicia es el equilibrio perfecto.'
    },
    city: {
      title: 'Ciudad Justa',
      description: 'Una ciudad donde cada grupo cumple su función respetando a los demás. Los gobernantes gobiernan sabiamente, los guardianes protegen lealmente, y los productores trabajan honestamente.'
    },
    body: { part: 'Cuerpo Entero', color: 'from-amber-300 to-yellow-500' }
  }
}

// Glossary data
const glossaryData = [
  {
    term: 'Alma',
    definition: 'Para Platón, el alma es la parte más importante del ser humano. Es inmortal y racional. El alma tiene tres partes que deben trabajar en armonía para que la persona sea justa y feliz.',
    example: 'Imagina que el alma es como un equipo: tiene un jefe (la razón), un defensor (la voluntad) y trabajadores (los deseos). Si todos colaboran bien, el equipo funciona.'
  },
  {
    term: 'Parte racional',
    definition: 'Es la parte del alma que piensa, reflexiona y busca la verdad. Nos permite aprender, razonar y tomar decisiones inteligentes. Debe ser la "jefa" del alma.',
    example: 'Cuando estudias para un examen en lugar de ver series, es tu parte racional la que está mandando.'
  },
  {
    term: 'Parte irascible',
    definition: 'Es la parte del alma relacionada con la voluntad, el valor y el orgullo. Nos da fuerza para defender lo que es justo y correcto.',
    example: 'Cuando defiendes a un compañero que están molestando injustamente, tu parte irascible está actuando.'
  },
  {
    term: 'Parte apetitiva',
    definition: 'Es la parte del alma que tiene los deseos y necesidades materiales: comer, beber, tener cosas... No es mala, pero debe estar controlada por la razón.',
    example: 'Cuando tienes ganas de comer todo el pastel pero decides comer solo un trozo, tu razón está controlando tu parte apetitiva.'
  },
  {
    term: 'Virtud',
    definition: 'Una virtud es una cualidad positiva que hace que una persona sea mejor. Para Platón, cada parte del alma tiene su virtud correspondiente cuando funciona correctamente.',
    example: 'La honestidad es una virtud: hace que las personas sean más confiables y mejores.'
  },
  {
    term: 'Prudencia',
    definition: 'Es la virtud de la parte racional del alma. Consiste en la sabiduría práctica para tomar buenas decisiones, conociendo la verdad y actuando en consecuencia. Es la capacidad de discernir lo que es bueno y conveniente en cada situación.',
    example: 'Un médico prudente no solo sabe medicina, sino también cuándo y cómo aplicar sus conocimientos para ayudar a cada paciente de la mejor manera posible.'
  },
  {
    term: 'Valentía',
    definition: 'Es la virtud de la parte irascible. No es no tener miedo, sino hacer lo correcto incluso cuando tenemos miedo. Es defender lo justo con coraje.',
    example: 'Un bombero que entra en un edificio en llamas para salvar a alguien está mostrando valentía.'
  },
  {
    term: 'Templanza',
    definition: 'También llamada moderación. Es la virtud de controlar los deseos y apetitos para que no dominen nuestra vida. Es saber cuándo es suficiente.',
    example: 'Puedes disfrutar de los videojuegos, pero con templanza sabes cuándo parar para hacer otras cosas importantes.'
  },
  {
    term: 'Justicia',
    definition: 'Para Platón, la justicia NO es una virtud más, sino el resultado de que todas las partes del alma cumplan bien su función en armonía. Es el orden perfecto.',
    example: 'En una orquesta, la justicia sería que cada músico toque su parte correctamente, sin intentar sobresalir sobre los demás, creando una música hermosa juntos.'
  },
  {
    term: 'Ciudad ideal',
    definition: 'El modelo de sociedad perfecta que describe Platón. En ella, cada persona hace lo que mejor sabe hacer y todos trabajan en armonía para el bien común.',
    example: 'Imagina una ciudad donde todos hacen lo que mejor saben: los que saben enseñar enseñan, los que saben construir construyen, y todos respetan su papel.'
  },
  {
    term: 'Gobernantes',
    definition: 'En la ciudad ideal de Platón, son las personas que han recibido la mejor educación (filósofos) y usan su razón para dirigir la ciudad con prudencia.',
    example: 'Serían como los directores de una escuela que toman decisiones pensando en lo mejor para todos los estudiantes.'
  },
  {
    term: 'Guardianes',
    definition: 'Son los defensores de la ciudad. Protegen a la comunidad de amenazas externas y mantienen el orden interno. Deben ser valientes y leales.',
    example: 'Como los policías y soldados que protegen nuestra sociedad actual.'
  },
  {
    term: 'Productores',
    definition: 'Son las personas que trabajan creando bienes y servicios necesarios: agricultores, artesanos, comerciantes... Su trabajo sostiene materialmente a la comunidad.',
    example: 'El panadero que hace el pan, el carpintero que hace muebles, el agricultor que cultiva alimentos.'
  },
  {
    term: 'Paideia',
    definition: 'La paideia es el proceso educativo integral que forma al futuro ciudadano en conocimientos y en la virtud y la justicia. Solo así es posible llegar a una sociedad de ciudadanos justos y conseguir una polis ideal.',
    example: 'La paideia no es solo ir al colegio a aprender datos, sino formar el carácter y desarrollar todas las capacidades para ser una persona virtuosa y un buen ciudadano.'
  },
  {
    term: 'Conocimiento',
    definition: 'Para Platón, el verdadero conocimiento es entender las Ideas eternas e inmutables, no solo las apariencias de las cosas. Es saber el "por qué" profundo de las cosas.',
    example: 'Conocer de verdad un triángulo no es ver uno dibujado, sino entender qué hace que algo sea un triángulo (tener tres lados, tres ángulos, etc.).'
  },
  {
    term: 'Opinión',
    definition: 'Es un conocimiento superficial sobre las cosas que cambian. Platón la distingue del verdadero conocimiento. Las opiniones pueden ser verdaderas o falsas, pero no son conocimiento seguro.',
    example: 'Decir "creo que va a llover" es una opinión. No es conocimiento hasta que entiendes realmente por qué llueve.'
  },
  {
    term: 'Mito de la Caverna',
    definition: 'Es una historia que cuenta Platón para explicar cómo pasamos de la ignorancia al conocimiento. Los prisioneros ven solo sombras y creen que son la realidad, hasta que uno sale y descubre el mundo real.',
    example: 'Es como si solo hubieras visto películas toda tu vida y de repente salieras al mundo real: todo sería nuevo y más intenso.'
  },
  {
    term: 'Mito del Auriga',
    definition: 'Describe el alma como un auriga (conductor) que guía un carro tirado por dos caballos: uno noble (la voluntad) y uno rebelde (los deseos). La razón debe guiar ambos.',
    example: 'Imagina que vas en bicicleta: tú (la razón) debes dirigir, pero a veces las piernas te piden parar (deseos) y otras veces te dan fuerza (voluntad).'
  },
  {
    term: 'Símil de la Línea',
    definition: 'Platón imagina una línea dividida en cuatro partes que representan niveles de conocimiento: desde las imágenes (nivel más bajo) hasta las Ideas perfectas (nivel más alto).',
    example: 'Es como subir una escalera: abajo está ver una foto de algo, luego ver el objeto real, después entender cómo funciona, y arriba del todo comprender su esencia.'
  }
]

// Triple Correspondence Component
function TripleCorrespondence() {
  const [hoveredKey, setHoveredKey] = useState<CorrespondenceKey | null>(null)

  const keys: CorrespondenceKey[] = ['rational', 'irascible', 'appetitive', 'justice']

  const getHighlightClass = (key: CorrespondenceKey) => {
    if (hoveredKey === null) return 'bg-card hover:bg-accent/50'
    if (hoveredKey === key) return 'bg-primary/20 ring-2 ring-primary scale-105 shadow-lg'
    return 'opacity-40'
  }

  const getJusticeHighlightClass = () => {
    if (hoveredKey === null) return 'bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/30 dark:to-yellow-900/30'
    if (hoveredKey === 'justice') return 'bg-gradient-to-r from-amber-200 to-yellow-200 dark:from-amber-800/50 dark:to-yellow-800/50 ring-2 ring-amber-500 scale-105'
    return 'opacity-40'
  }

  return (
    <div className="space-y-6">
      {/* Main triple correspondence grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {/* Soul Parts Column */}
        <div className="space-y-3">
          <h3 className="text-center font-semibold text-lg bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-4">
            Partes del Alma
          </h3>
          {keys.filter(k => k !== 'justice').map((key) => (
            <Card 
              key={key}
              className={`cursor-pointer transition-all duration-300 ${getHighlightClass(key)}`}
              onMouseEnter={() => setHoveredKey(key)}
              onMouseLeave={() => setHoveredKey(null)}
            >
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  {correspondenceData[key].soul.icon}
                  {correspondenceData[key].soul.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {correspondenceData[key].soul.description}
                </p>
                <Badge variant="outline" className="mt-2">
                  {correspondenceData[key].body.part}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Virtues Column */}
        <div className="space-y-3">
          <h3 className="text-center font-semibold text-lg bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent mb-4">
            Virtudes
          </h3>
          {keys.filter(k => k !== 'justice').map((key) => (
            <Card 
              key={key}
              className={`cursor-pointer transition-all duration-300 ${getHighlightClass(key)}`}
              onMouseEnter={() => setHoveredKey(key)}
              onMouseLeave={() => setHoveredKey(null)}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  {correspondenceData[key].virtue.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {correspondenceData[key].virtue.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* City Parts Column */}
        <div className="space-y-3">
          <h3 className="text-center font-semibold text-lg bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent mb-4">
            Partes de la Ciudad
          </h3>
          {keys.filter(k => k !== 'justice').map((key) => (
            <Card 
              key={key}
              className={`cursor-pointer transition-all duration-300 ${getHighlightClass(key)}`}
              onMouseEnter={() => setHoveredKey(key)}
              onMouseLeave={() => setHoveredKey(null)}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  {key === 'rational' && <Users className="w-5 h-5 text-blue-500" />}
                  {key === 'irascible' && <Sword className="w-5 h-5 text-red-500" />}
                  {key === 'appetitive' && <Hammer className="w-5 h-5 text-green-500" />}
                  {correspondenceData[key].city.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {correspondenceData[key].city.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Justice Card - Full Width */}
      <Card 
        className={`cursor-pointer transition-all duration-300 border-2 border-amber-300 dark:border-amber-700 ${getJusticeHighlightClass()}`}
        onMouseEnter={() => setHoveredKey('justice')}
        onMouseLeave={() => setHoveredKey(null)}
      >
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-xl">
            <Scale className="w-7 h-7 text-amber-600" />
            {correspondenceData.justice.soul.title}
          </CardTitle>
          <CardDescription className="text-center text-base">
            El resultado del equilibrio perfecto entre todas las partes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-lg bg-background/50">
              <Brain className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-sm font-medium">En el Alma</p>
              <p className="text-xs text-muted-foreground mt-1">
                {correspondenceData.justice.soul.description}
              </p>
            </div>
            <div className="text-center p-4 rounded-lg bg-background/50">
              <Sparkles className="w-8 h-8 mx-auto mb-2 text-amber-500" />
              <p className="text-sm font-medium">Como Virtud</p>
              <p className="text-xs text-muted-foreground mt-1">
                {correspondenceData.justice.virtue.description}
              </p>
            </div>
            <div className="text-center p-4 rounded-lg bg-background/50">
              <Users className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <p className="text-sm font-medium">En la Ciudad</p>
              <p className="text-xs text-muted-foreground mt-1">
                {correspondenceData.justice.city.description}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Body Archetype Component
function BodyArchetype() {
  const [activePart, setActivePart] = useState<CorrespondenceKey | null>(null)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      {/* Body Visual */}
      <div className="relative flex justify-center">
        <div className="relative w-64 h-[500px]">
          {/* Human body silhouette with anatomically correct proportions */}
          <svg viewBox="0 0 200 400" className="w-full h-full">
            {/* Head - approximately 1/8 of height */}
            <ellipse cx="100" cy="30" rx="28" ry="30" className="fill-muted stroke-border stroke-2" />
            
            {/* Neck */}
            <rect x="90" y="55" width="20" height="18" className="fill-muted stroke-border stroke-2" />
            
            {/* Shoulders and Upper Torso */}
            <path d="M55 73 L145 73 L140 90 L60 90 Z" className="fill-muted stroke-border stroke-2" />
            
            {/* Chest (Pecho/Corazón) - Irascible part - upper torso */}
            <path d="M60 90 L140 90 L135 155 L65 155 Z" className="fill-muted stroke-border stroke-2" />
            
            {/* Abdomen/Belly (Vientre) - Appetitive part - smaller lower torso */}
            <path d="M65 155 L135 155 L125 200 L75 200 Z" className="fill-muted stroke-border stroke-2" />
            
            {/* Arms */}
            <path d="M55 75 L25 165 L40 170 L65 100" className="fill-muted stroke-border stroke-2" />
            <path d="M145 75 L175 165 L160 170 L135 100" className="fill-muted stroke-border stroke-2" />
            
            {/* Hips */}
            <path d="M75 200 L125 200 L120 235 L80 235 Z" className="fill-muted stroke-border stroke-2" />
            
            {/* Legs */}
            <path d="M80 235 L95 235 L93 400 L78 400 Z" className="fill-muted stroke-border stroke-2" />
            <path d="M105 235 L120 235 L122 400 L107 400 Z" className="fill-muted stroke-border stroke-2" />

            {/* Interactive overlays */}
            {/* Head - Rational */}
            <ellipse 
              cx="100" cy="30" rx="28" ry="30" 
              className={`cursor-pointer transition-all duration-300 ${activePart === 'rational' ? 'fill-blue-400/60' : 'fill-transparent hover:fill-blue-400/20'}`}
              onMouseEnter={() => setActivePart('rational')}
              onMouseLeave={() => setActivePart(null)}
            />
            {/* Chest - Irascible */}
            <path 
              d="M60 90 L140 90 L135 155 L65 155 Z" 
              className={`cursor-pointer transition-all duration-300 ${activePart === 'irascible' ? 'fill-orange-400/60' : 'fill-transparent hover:fill-orange-400/20'}`}
              onMouseEnter={() => setActivePart('irascible')}
              onMouseLeave={() => setActivePart(null)}
            />
            {/* Abdomen - Appetitive (smaller) */}
            <path 
              d="M65 155 L135 155 L125 200 L75 200 Z" 
              className={`cursor-pointer transition-all duration-300 ${activePart === 'appetitive' ? 'fill-green-400/60' : 'fill-transparent hover:fill-green-400/20'}`}
              onMouseEnter={() => setActivePart('appetitive')}
              onMouseLeave={() => setActivePart(null)}
            />
          </svg>

          {/* Labels - positioned correctly */}
          <div className="absolute top-[5%] left-full ml-2">
            <Badge className={`bg-gradient-to-r from-blue-400 to-amber-400 ${activePart === 'rational' ? 'scale-110' : ''} transition-transform`}>
              Cabeza
            </Badge>
          </div>
          <div className="absolute top-[30%] left-full ml-2">
            <Badge className={`bg-gradient-to-r from-orange-400 to-red-500 ${activePart === 'irascible' ? 'scale-110' : ''} transition-transform`}>
              Pecho/Corazón
            </Badge>
          </div>
          <div className="absolute top-[50%] left-full ml-2">
            <Badge className={`bg-gradient-to-r from-green-400 to-emerald-600 ${activePart === 'appetitive' ? 'scale-110' : ''} transition-transform`}>
              Vientre
            </Badge>
          </div>
        </div>
      </div>

      {/* Explanation Panel */}
      <div className="space-y-4">
        {activePart === null && (
          <Card className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="w-6 h-6 text-amber-600" />
                El Cuerpo como Metáfora
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Para Platón, el cuerpo humano es una metáfora visible del alma. 
                Cada parte del cuerpo corresponde a una parte del alma, una virtud y una función social.
              </p>
              <p className="text-muted-foreground mt-2">
                <strong>Interactúa:</strong> Pasa el cursor sobre las diferentes partes del cuerpo 
                para descubrir las correspondencias.
              </p>
            </CardContent>
          </Card>
        )}

        {activePart && activePart !== 'justice' && (
          <Card className={`bg-gradient-to-br ${correspondenceData[activePart].body.color} bg-opacity-10`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {correspondenceData[activePart].soul.icon}
                {correspondenceData[activePart].soul.title}
              </CardTitle>
              <CardDescription>
                {correspondenceData[activePart].body.part}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-background/50 rounded-lg">
                  <p className="text-xs font-medium text-muted-foreground">Virtud</p>
                  <p className="font-semibold">{correspondenceData[activePart].virtue.title}</p>
                </div>
                <div className="p-3 bg-background/50 rounded-lg">
                  <p className="text-xs font-medium text-muted-foreground">En la Ciudad</p>
                  <p className="font-semibold">{correspondenceData[activePart].city.title}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {correspondenceData[activePart].soul.description}
              </p>
            </CardContent>
          </Card>
        )}

        <Card className="border-amber-300 dark:border-amber-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-600" />
              La Justicia es Global
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              La justicia <strong>no es una parte más</strong> del cuerpo o del alma. 
              Es el <strong>estado de equilibrio</strong> del conjunto. 
              Un cuerpo está sano cuando todas sus partes funcionan en armonía, 
              no cuando una domina a las demás.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Myth of the Cave Component
function MythOfTheCave() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sun className="w-6 h-6 text-amber-500" />
          El Mito de la Caverna
        </CardTitle>
        <CardDescription>
          El camino del desconocimiento hacia la verdad
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Introduction */}
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <p className="text-muted-foreground leading-relaxed">
            El Mito de la Caverna es una de las alegorías más famosas de la historia de la filosofía. Platón la utiliza en su obra "La República" para explicar cómo es el proceso de educación y cómo pasamos de la ignorancia al conocimiento verdadero. A través de esta historia, podemos comprender mejor su teoría de las Ideas y la importancia de la filosofía como camino hacia la verdad.
          </p>
        </div>

        {/* The Story */}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg text-amber-700 dark:text-amber-400">La historia</h4>
          
          <div className="space-y-4 text-muted-foreground">
            <p className="leading-relaxed">
              Imagina una caverna profunda y oscura, conectada con el exterior por un pasadizo largo y ascendente. Dentro de esta caverna hay personas que han vivido desde su nacimiento encadenadas por el cuello y las piernas, de manera que solo pueden mirar hacia el fondo de la caverna, nunca hacia la entrada ni hacia sí mismos. Detrás de ellos, cerca de la entrada, hay un fuego que arde constantemente. Entre el fuego y los prisioneros pasa un camino por el que transitan personas llevando todo tipo de objetos: figuras de hombres y animales, vasijas, herramientas. Estos objetos proyectan sus sombras sobre la pared del fondo, que es lo único que los prisioneros pueden ver.
            </p>
            
            <p className="leading-relaxed">
              Para los prisioneros, esas sombras son la única realidad que conocen. Nunca han visto los objetos reales ni el fuego que produce las sombras. Si uno de los portadores habla, el eco hace que la voz parezca venir de las sombras de la pared. Los prisioneros, que no conocen otra cosa, creen que las sombras hablan y que son seres reales. Incluso podrían organizar concursos para ver quién identifica mejor las sombras o predice qué aparecerá después. Se sentirían orgullosos de su habilidad, sin saber que todo es una ilusión.
            </p>

            <p className="leading-relaxed">
              Un día, uno de los prisioneros es liberado y obligado a levantarse y mirar hacia la luz del fuego. Al principio, el resplandor le deslumbra y le causa dolor. Ve los objetos reales y el fuego, pero al principio no los reconoce: las sombras le parecen más reales que las cosas mismas. Poco a poco, sus ojos se acostumbran y comprende que las sombras eran solo proyecciones de objetos reales. Esta es su primera etapa de conocimiento: descubre que existía algo más real que lo que conocía.
            </p>

            <p className="leading-relaxed">
              Luego, alguien le obliga a subir por el difícil camino hacia la salida de la caverna. El ascenso es duro y doloroso. Cuando llega al exterior, la luz del sol es tan intensa que le ciega completamente. Solo puede ver las sombras al principio, luego los reflejos en el agua, después los objetos mismos, y finalmente, cuando sus ojos se han acostumbrado del todo, puede mirar directamente al sol. Entiende entonces que el sol es lo que produce las estaciones, los años, y que gobierna todo lo visible en el mundo exterior. Comprende también que su vida anterior era una vida en la oscuridad, contemplando solo apariencias de realidad.
            </p>

            <p className="leading-relaxed">
              El prisionero liberado recuerda entonces a sus antiguos compañeros y siente compasión por ellos. Piensa que preferiría ser un pobre en el mundo real que un rey en la caverna. Decide bajar para contarles lo que ha descubierto. Pero cuando vuelve, sus ojos ya no están acostumbrados a la oscuridad y ve mal las sombras. Los otros prisioneros se ríen de él. Le dicen que se ha estropeado los ojos subiendo al exterior y que no merece la pena intentar subir. Si alguien intentara liberarlos y hacerlos subir, incluso lo matarían para impedirlo.
            </p>
          </div>
        </div>

        {/* Meaning */}
        <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg space-y-3">
          <h4 className="font-semibold text-amber-700 dark:text-amber-400">¿Qué significa todo esto?</h4>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p><strong className="text-foreground">La caverna</strong> representa el mundo sensible en el que vivimos, el mundo de las apariencias. Es el mundo que percibimos con nuestros sentidos, pero que para Platón es solo una copia imperfecta del verdadero mundo de las Ideas.</p>
            <p><strong className="text-foreground">Los prisioneros</strong> somos nosotros, las personas que vivimos sin filosofar, que aceptamos como real lo que vemos y oímos sin cuestionar si hay algo más verdadero detrás.</p>
            <p><strong className="text-foreground">Las sombras</strong> son las cosas materiales que percibimos, pero también las opiniones y creencias sin fundamento que aceptamos como verdaderas.</p>
            <p><strong className="text-foreground">El fuego</strong> es el sol del mundo sensible, una luz imperfecta que solo permite ver imágenes y reflejos de la verdadera realidad.</p>
            <p><strong className="text-foreground">El ascenso</strong> representa el proceso de educación y filosofía. Es difícil y doloroso porque requires abandonar nuestras creencias cómodas y aceptar que muchas cosas que dabamos por ciertas eran solo apariencias.</p>
            <p><strong className="text-foreground">El sol</strong> representa la Idea del Bien, la verdad máxima y el principio que ordena toda la realidad. Es el objetivo final del conocimiento filosófico.</p>
            <p><strong className="text-foreground">El regreso</strong> es la tarea del filósofo, que tras alcanzar la verdad debe volver al mundo ordinario para enseñar a los demás. Platón pensaba que los gobernantes ideales debían ser filósofos formados de esta manera.</p>
          </div>
        </div>

        {/* Connection */}
        <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Conexión con el alma y la ciudad</h4>
          <p className="text-sm text-muted-foreground">
            El mito de la caverna está íntimamente relacionado con las tres partes del alma. El prisionero que asciende hacia la luz está desarrollando su <strong>parte racional</strong>, que es la única capaz de alcanzar el conocimiento verdadero. La capacidad de resistir el dolor del ascenso y el esfuerzo por volver para ayudar a los demás depende de la <strong>parte irascible</strong> (voluntad y valor). Y el control de los impulsos que nos mantendrían cómodos en la caverna requiere el buen funcionamiento de la <strong>parte apetitiva</strong>. Los gobernantes de la ciudad ideal deben ser como el prisionero liberado: personas que han completado el camino del conocimiento y pueden guiar a los demás con sabiduría.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

// Myth of the Charioteer Component
function MythOfTheCharioteer() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-6 h-6 text-purple-500" />
          El Mito del Auriga
        </CardTitle>
        <CardDescription>
          El alma como un carro tirado por dos caballos
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Introduction */}
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <p className="text-muted-foreground leading-relaxed">
            El Mito del Auriga, también conocido como la alegoría del carro alado, aparece en el diálogo "Fedro" de Platón. Esta imagen poderosa nos ayuda a comprender la estructura del alma humana y el conflicto constante entre nuestras diferentes motivaciones y deseos. A diferencia del Mito de la Caverna, que se centra en el conocimiento, este mito explica la dinámica interior de la psique humana y cómo se relaciona con la justicia personal.
          </p>
        </div>

        {/* The Story */}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg text-purple-700 dark:text-purple-400">La imagen del alma</h4>
          
          <div className="space-y-4 text-muted-foreground">
            <p className="leading-relaxed">
              Imagina que el alma es como un carro tirado por un par de caballos alados, conducido por un auriga (un cochero). El auriga representa la parte racional del alma: es quien sostiene las riendas, quien decide el destino del carro y quien debe guiar el viaje. Los dos caballos representan las otras dos partes del alma, pero son muy diferentes entre sí.
            </p>

            <p className="leading-relaxed">
              <strong className="text-foreground">El primer caballo</strong> es noble y hermoso. Es de color blanco, tiene ojos claros y porte elegante. Este caballo ama el honor, la verdad y la belleza. No necesita ser forzado para obedecer las riendas del auriga; de hecho, coopera voluntariamente con él. Cuando el auriga le guía hacia lo bueno y lo justo, este caballo responde con entusiasmo. Representa la parte irascible del alma cuando está bien educada: la voluntad, el valor, el impulso noble que nos empuja a defender lo correcto y a aspirar a cosas elevadas.
            </p>

            <p className="leading-relaxed">
              <strong className="text-foreground">El segundo caballo</strong> es completamente diferente. Es de color oscuro, tiene aspecto tosco y ojos inyectados en sangre. Es obstinado, arrogante y difícil de controlar. Este caballo quiere satisfacer sus apetitos inmediatamente: comida, bebida, placeres sexuales, posesiones materiales. Se resiste a las riendas del auriga, tira hacia donde quiere ir y a menudo intenta desbocarse. Representa la parte apetitiva del alma, los deseos y necesidades materiales que, si no son controlados, pueden llevarnos al desastre.
            </p>

            <p className="leading-relaxed">
              El auriga debe conducir este carro desigual a través de un camino difícil, hacia el lugar donde moran las Ideas eternas, especialmente la Belleza y el Bien. Para llegar, necesita mantener el control sobre el caballo oscuro mientras aprovecha la fuerza cooperativa del caballo blanco. Si el caballo oscuro se desboca, el carro se sale del camino. Si el auriga es demasiado débil, pierde el control. Solo cuando los tres trabajan en armonía (el auriga dirigiendo sabiamente, el caballo blanco cooperando con fuerza, el caballo oscuro controlado pero con sus necesidades satisfechas de forma equilibrada) el alma puede alcanzar su destino.
            </p>
          </div>
        </div>

        {/* Three Scenarios */}
        <div className="space-y-3">
          <h4 className="font-semibold text-lg text-purple-700 dark:text-purple-400">Tres escenarios posibles</h4>
          
          <div className="grid gap-3">
            <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg">
              <h5 className="font-medium text-green-700 dark:text-green-400 mb-2">El alma justa y armoniosa</h5>
              <p className="text-sm text-muted-foreground">
                El auriga es fuerte y sabio. El caballo blanco coopera con entusiasmo. El caballo oscuro ha sido domado: sus necesidades se satisfacen de forma equilibrada, pero no domina. El carro avanza suavemente hacia la verdad. Esta alma experimenta paz interior, autocontrol y la capacidad de alcanzar el conocimiento verdadero. Es el estado de justicia interior que Platón considera ideal.
              </p>
            </div>

            <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg">
              <h5 className="font-medium text-amber-700 dark:text-amber-400 mb-2">El alma en conflicto</h5>
              <p className="text-sm text-muted-foreground">
                El auriga lucha por mantener el control. El caballo blanco quiere obedecer pero se ve arrastrado por el oscuro. Hay una batalla constante entre lo que la razón dice que es correcto y lo que los deseos piden. Esta es la situación más común en la mayoría de las personas: queremos hacer lo bueno, pero a veces cedemos a las tentaciones. Es una situación inestable que requiere educación continua.
              </p>
            </div>

            <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg">
              <h5 className="font-medium text-red-700 dark:text-red-400 mb-2">El alma injusta</h5>
              <p className="text-sm text-muted-foreground">
                El caballo oscuro se ha desbocado completamente. El auriga ha perdido las riendas o es demasiado débil. El caballo blanco está arrastrado contra su voluntad. El carro avanza sin rumbo, persiguiendo satisfacciones inmediatas sin considerar las consecuencias. Esta persona es esclava de sus impulsos, incapaz de controlarse. Es lo que Platón llama "tiranía interior": un estado de completa injusticia que lleva a la infelicidad.
              </p>
            </div>
          </div>
        </div>

        {/* Connection */}
        <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-lg">
          <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">Conexión con las virtudes y la ciudad</h4>
          <p className="text-sm text-muted-foreground">
            El auriga representa la <strong>parte racional</strong> y su virtud es la <strong>prudencia</strong> (sabiduría para dirigir). El caballo blanco es la <strong>parte irascible</strong> y su virtud es la <strong>valentía</strong> (fuerza para apoyar lo correcto). El caballo oscuro es la <strong>parte apetitiva</strong> y su virtud es la <strong>templanza</strong> (autocontrol de los deseos). La <strong>justicia</strong> no es un elemento separado, sino el estado de armonía entre los tres: cuando cada uno cumple su función correctamente. En la ciudad, los gobernantes son como el auriga (razón), los guardianes como el caballo blanco (fuerza leal), y los productores como el caballo oscuro bien domado (satisfacen las necesidades materiales sin dominar).
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

// Simile of the Line Component
function SimileOfTheLine() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-indigo-500" />
          El Símil de la Línea
        </CardTitle>
        <CardDescription>
          Los cuatro niveles de conocimiento en la filosofía platónica
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Introduction */}
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <p className="text-muted-foreground leading-relaxed">
            El Símil de la Línea es una explicación que Platón ofrece también en "La República" para distinguir entre diferentes tipos de conocimiento. Imaginemos una línea dividida en dos partes desiguales, y luego cada una de esas partes subdividida nuevamente. El resultado son cuatro segmentos que representan cuatro niveles de conocimiento, desde el más bajo (las meras imágenes) hasta el más alto (el conocimiento de las Ideas eternas). Este esquema nos ayuda a entender por qué la educación filosófica es necesaria y qué significa realmente "conocer" algo.
          </p>
        </div>

        {/* Four Levels */}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg text-indigo-700 dark:text-indigo-400">Los cuatro niveles de conocimiento</h4>
          
          {/* Level 1 */}
          <div className="bg-slate-50 dark:bg-slate-900/30 p-4 rounded-lg border-l-4 border-slate-400">
            <h5 className="font-medium text-slate-700 dark:text-slate-300 mb-2">
              1. Imaginación (Eikasia) — El nivel más bajo
            </h5>
            <p className="text-sm text-muted-foreground mb-2">
              En este primer nivel, nuestro conocimiento se basa únicamente en imágenes, sombras, reflejos y apariencias. No conocemos las cosas reales, sino solo representaciones de ellas. Es el nivel más superficial y engañoso del conocimiento. La persona que está en este nivel toma las imágenes por la realidad misma.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Ejemplos:</strong> Cuando vemos una fotografía y creemos conocer a la persona que aparece, cuando juzgamos algo solo por su apariencia externa, o cuando los prisioneros de la caverna creen que las sombras son seres reales. También incluye las imitaciones artísticas (una pintura de una cama) y todo tipo de copias de copias.
            </p>
          </div>

          {/* Level 2 */}
          <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border-l-4 border-blue-400">
            <h5 className="font-medium text-blue-700 dark:text-blue-300 mb-2">
              2. Creencia (Pistis) — El mundo de la opinión
            </h5>
            <p className="text-sm text-muted-foreground mb-2">
              En este segundo nivel, conocemos los objetos físicos reales, no solo sus imágenes. Sin embargo, seguimos en el mundo sensible, el mundo de lo que cambia, se corrompe y desaparece. Es lo que Platón llama "opinión" (doxa): un conocimiento que puede ser verdadero o falso, pero que nunca es completamente seguro porque se basa en cosas que no son permanentes.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Ejemplos:</strong> Ver un árbol real y conocerlo por percepción directa, tocar una mesa, conocer a una persona por su aspecto físico. Este conocimiento es mejor que el de las imágenes, pero sigue siendo limitado porque las cosas físicas cambian (el árbol crece y muere, la mesa se rompe, la persona envejece). Es el conocimiento propio de la vida cotidiana y de las ciencias empíricas.
            </p>
          </div>

          {/* Level 3 */}
          <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-lg border-l-4 border-purple-400">
            <h5 className="font-medium text-purple-700 dark:text-purple-300 mb-2">
              3. Pensamiento Racional (Dianoia) — El razonamiento
            </h5>
            <p className="text-sm text-muted-foreground mb-2">
              Aquí comenzamos a entrar en el mundo inteligible. Usamos la razón para comprender relaciones, conceptos abstractos y verdades matemáticas. A diferencia de los niveles anteriores, no dependemos de la percepción sensorial, sino del pensamiento. Sin embargo, todavía dependemos de hipótesis y de imágenes mentales para razonar.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Ejemplos:</strong> Resolver una ecuación matemática, entender un teorema geométrico, hacer demostraciones lógicas. Cuando un matemático dibuja un triángulo para demostrar una propiedad, usa una imagen sensible para llegar a una verdad inteligible. Es conocimiento, pero todavía depende de puntos de partida no demostrados (hipótesis).
            </p>
          </div>

          {/* Level 4 */}
          <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg border-l-4 border-amber-400">
            <h5 className="font-medium text-amber-700 dark:text-amber-300 mb-2">
              4. Conocimiento Verdadero (Noesis) — La inteligencia pura
            </h5>
            <p className="text-sm text-muted-foreground mb-2">
              Este es el nivel más alto del conocimiento. La inteligencia alcanza directamente las Ideas eternas e inmutables, sin necesidad de imágenes ni hipótesis. Es un conocimiento que se comprende a sí mismo, que no depende de nada exterior. La mente contempla directamente la verdad. El objetivo final es conocer la Idea del Bien, que es para Platón la verdad suprema.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Ejemplos:</strong> Comprender qué es la Justicia misma (no qué es justo en cada caso, sino la esencia de la justicia), entender qué es la Belleza en sí misma, conocer el Bien en cuanto tal. Es el conocimiento que tiene el filósofo que ha salido de la caverna y puede mirar directamente al sol. Es la meta de toda educación filosófica.
            </p>
          </div>
        </div>

        {/* Two Worlds */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg">
            <h5 className="font-medium text-blue-700 dark:text-blue-400 mb-2">Mundo Sensible (Doxa)</h5>
            <p className="text-sm text-muted-foreground">
              Los dos primeros niveles forman el mundo de la <strong>opinión</strong>. Conocemos mediante los sentidos, pero lo que conocemos es cambiante e imperfecto. Es el mundo de la caverna, de las sombras y de los objetos bajo la luz del fuego. La mayoría de las personas viven toda su vida en este nivel.
            </p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg">
            <h5 className="font-medium text-amber-700 dark:text-amber-400 mb-2">Mundo Inteligible (Episteme)</h5>
            <p className="text-sm text-muted-foreground">
              Los dos últimos niveles forman el mundo del <strong>conocimiento verdadero</strong>. Conocemos mediante la razón, y lo que conocemos son verdades eternas e inmutables. Es el mundo exterior de la caverna, donde primero vemos las cosas bajo la luz de la luna (pensamiento racional) y finalmente bajo la luz del sol (inteligencia pura).
            </p>
          </div>
        </div>

        {/* Connection */}
        <div className="bg-indigo-50 dark:bg-indigo-950/30 p-4 rounded-lg">
          <h4 className="font-semibold text-indigo-700 dark:text-indigo-400 mb-2">Conexión con los otros mitos y con el alma</h4>
          <p className="text-sm text-muted-foreground">
            El Símil de la Línea complementa perfectamente el Mito de la Caverna: los prisioneros que ven sombras están en el nivel de <strong>Imaginación</strong>; cuando ven los objetos bajo la luz del fuego, están en el nivel de <strong>Creencia</strong>; el prisionero que estudia matemáticas fuera de la caverna está en el nivel de <strong>Pensamiento Racional</strong>; y cuando finalmente contempla el sol, alcanza el <strong>Conocimiento Verdadero</strong>. Respecto al alma, solo la <strong>parte racional</strong> puede acceder a los dos niveles superiores. La educación del gobernante filósofo consiste precisamente en elevarse a través de estos cuatro niveles hasta alcanzar el conocimiento del Bien.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

// Justice Simulator Component
function JusticeSimulator() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)

  // Define preset scenarios with closed options
  const scenarios = [
    {
      id: 'justice',
      title: 'Justicia perfecta',
      description: 'Las tres partes están equilibradas y la razón guía',
      reason: 100,
      will: 100,
      desires: 100,
      justiceLevel: 100,
      icon: <CheckCircle className="w-5 h-5" />,
      color: 'border-green-500 bg-green-50 dark:bg-green-950/30',
      activeColor: 'bg-green-500 text-white',
      result: {
        title: 'Estado de Justicia',
        description: 'La razón guía con sabiduría, la voluntad apoya las decisiones correctas, y los deseos están controlados pero satisfechos de forma equilibrada. Es el estado ideal del alma.',
        bodyState: 'El cuerpo está en perfecto equilibrio. La cabeza, el pecho y el vientre funcionan en armonía. Hay salud, bienestar y paz interior.',
        cityState: 'Los gobernantes dirigen sabiamente, los guardianes protegen lealmente, los productores trabajan honestamente. Paz, prosperidad y justicia para todos.',
        advice: 'Este es el estado ideal que Platón describe. Mantenerlo requiere educación continua y práctica constante de las virtudes.'
      }
    },
    {
      id: 'reason-dominant',
      title: 'Razón única dominante',
      description: 'Solo la razón domina, las otras partes están débiles',
      reason: 90,
      will: 30,
      desires: 20,
      justiceLevel: 35,
      icon: <Brain className="w-5 h-5" />,
      color: 'border-blue-500 bg-blue-50 dark:bg-blue-950/30',
      activeColor: 'bg-blue-500 text-white',
      result: {
        title: 'El Intelectual Aislado',
        description: 'La razón está muy desarrollada, pero falta la fuerza de voluntad para actuar y los deseos están reprimidos. Puede haber gran conocimiento pero poca capacidad de acción.',
        bodyState: 'La cabeza domina pero el cuerpo está débil. Falta energía vital. Puede haber exceso de reflexión y poca acción.',
        cityState: 'Gobernantes sabios pero sin el apoyo de guardianes fuertes ni de productores activos. La ciudad tiene buenas leyes pero no puede ejecutarlas.',
        advice: 'La razón necesita del apoyo de la voluntad y de un trato equilibrado con los deseos. El sabio también debe poder actuar.'
      }
    },
    {
      id: 'will-dominant',
      title: 'Fuerza dominante',
      description: 'La voluntad domina sin guía de la razón',
      reason: 25,
      will: 90,
      desires: 40,
      justiceLevel: 30,
      icon: <Shield className="w-5 h-5" />,
      color: 'border-orange-500 bg-orange-50 dark:bg-orange-950/30',
      activeColor: 'bg-orange-500 text-white',
      result: {
        title: 'El Guerrero Sin Rumbo',
        description: 'La voluntad y la fuerza mandan sin la guía de la razón. Puede haber valor y determinación, pero sin sabiduría para dirigirlas correctamente.',
        bodyState: 'El pecho domina sobre la cabeza. Hay impulsividad, agresividad, y tendencia a los conflictos. El cuerpo está tenso y en alerta constante.',
        cityState: 'Los guardianes toman el poder. Imponen orden por la fuerza, pero sin la sabiduría necesaria para gobernar. Puede derivar en militarismo y tiranía.',
        advice: 'La fuerza sin sabiduría es peligrosa. La educación y el desarrollo de la razón son necesarios para dirigir el valor hacia causas justas.'
      }
    },
    {
      id: 'desires-dominant',
      title: 'Deseos dominantes',
      description: 'Los deseos y apetitos controlan el alma',
      reason: 15,
      will: 20,
      desires: 95,
      justiceLevel: 15,
      icon: <Utensils className="w-5 h-5" />,
      color: 'border-red-500 bg-red-50 dark:bg-red-950/30',
      activeColor: 'bg-red-500 text-white',
      result: {
        title: 'Tiranía de los Deseos',
        description: 'Los deseos han tomado el control total. La persona busca solo el placer inmediato sin pensar en las consecuencias ni en lo que es correcto.',
        bodyState: 'El vientre domina completamente. Hay excesos de todo tipo: comida, bebida, placeres. El cuerpo sufre las consecuencias de la falta de control.',
        cityState: 'En la ciudad, los productores mandan sobre los gobernantes y guardianes. Se persigue el beneficio económico y el placer por encima de todo. Corrupción y caos total.',
        advice: 'Este es el estado más bajo del alma. Es urgente desarrollar la razón y la voluntad para recuperar el control antes de que sea demasiado tarde.'
      }
    }
  ]

  const currentScenario = selectedScenario ? scenarios.find(s => s.id === selectedScenario) : null

  return (
    <div className="space-y-6">
      <div className="text-center mb-4">
        <p className="text-muted-foreground">
          Selecciona un escenario para ver cómo afecta a la justicia del alma y de la ciudad.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario buttons */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg mb-4">Escenarios posibles:</h3>
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenario(scenario.id)}
              className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                selectedScenario === scenario.id 
                  ? `${scenario.activeColor} border-transparent shadow-lg scale-[1.02]` 
                  : `${scenario.color} hover:scale-[1.01]`
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${selectedScenario === scenario.id ? 'bg-white/20' : 'bg-background'}`}>
                  {scenario.icon}
                </div>
                <div>
                  <h4 className="font-semibold">{scenario.title}</h4>
                  <p className={`text-sm ${selectedScenario === scenario.id ? 'text-white/80' : 'text-muted-foreground'}`}>
                    {scenario.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Results panel */}
        <div className="space-y-4">
          {currentScenario ? (
            <>
              {/* Justice meter */}
              <Card className="border-2 border-amber-300 dark:border-amber-700">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Scale className="w-6 h-6 text-amber-500" />
                      Nivel de Justicia
                    </span>
                    <span className={`text-2xl font-bold ${
                      currentScenario.justiceLevel >= 60 ? 'text-green-600' : 
                      currentScenario.justiceLevel >= 30 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {currentScenario.justiceLevel}%
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress 
                    value={currentScenario.justiceLevel} 
                    className={`h-4 ${
                      currentScenario.justiceLevel >= 60 ? 'bg-green-100' : 
                      currentScenario.justiceLevel >= 30 ? 'bg-amber-100' : 'bg-red-100'
                    }`} 
                  />
                  {/* Mini bars for each part */}
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Razón</p>
                      <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 transition-all duration-500" 
                          style={{ width: `${currentScenario.reason}%` }}
                        />
                      </div>
                      <p className="text-xs font-medium mt-1">{currentScenario.reason}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Voluntad</p>
                      <div className="h-2 bg-orange-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-orange-500 transition-all duration-500" 
                          style={{ width: `${currentScenario.will}%` }}
                        />
                      </div>
                      <p className="text-xs font-medium mt-1">{currentScenario.will}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Deseos</p>
                      <div className="h-2 bg-green-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 transition-all duration-500" 
                          style={{ width: `${currentScenario.desires}%` }}
                        />
                      </div>
                      <p className="text-xs font-medium mt-1">{currentScenario.desires}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Result card */}
              <Card className={`${scenarios.find(s => s.id === selectedScenario)?.color} border-2`}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2">
                    {currentScenario.result.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm">{currentScenario.result.description}</p>
                  
                  <div className="p-3 bg-background/50 rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground">En el cuerpo:</p>
                    <p className="text-sm">{currentScenario.result.bodyState}</p>
                  </div>
                  
                  <div className="p-3 bg-background/50 rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground">En la ciudad:</p>
                    <p className="text-sm">{currentScenario.result.cityState}</p>
                  </div>
                  
                  <div className="p-3 bg-background/50 rounded-lg border-l-4 border-primary">
                    <p className="text-sm font-medium">{currentScenario.result.advice}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Visual body state */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Estado del Cuerpo</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center gap-1">
                    {/* Head */}
                    <div className={`w-12 h-12 rounded-full transition-all duration-500 ${
                      currentScenario.reason >= currentScenario.will && currentScenario.reason >= currentScenario.desires 
                        ? 'bg-blue-500 scale-110' 
                        : currentScenario.reason < 30 
                          ? 'bg-blue-200 scale-90 opacity-50' 
                          : 'bg-blue-400'
                    }`} />
                    {/* Torso */}
                    <div className={`w-16 h-16 rounded-lg transition-all duration-500 ${
                      currentScenario.will > currentScenario.reason && currentScenario.will > currentScenario.desires
                        ? 'bg-orange-500 scale-110'
                        : currentScenario.will < 30
                          ? 'bg-orange-200 scale-90 opacity-50'
                          : 'bg-orange-400'
                    }`} />
                    {/* Abdomen */}
                    <div className={`w-14 h-12 rounded-lg transition-all duration-500 ${
                      currentScenario.desires > currentScenario.reason && currentScenario.desires > currentScenario.will
                        ? 'bg-green-500 scale-110'
                        : currentScenario.desires < 30
                          ? 'bg-green-200 scale-90 opacity-50'
                          : 'bg-green-400'
                    }`} />
                  </div>
                  <div className="flex justify-center gap-3 mt-2 text-xs">
                    <span className="text-blue-600">Razón</span>
                    <span className="text-orange-600">Voluntad</span>
                    <span className="text-green-600">Deseos</span>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="h-full flex items-center justify-center min-h-[400px]">
              <CardContent className="text-center">
                <Scale className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
                <h3 className="text-lg font-medium text-muted-foreground mb-2">
                  Selecciona un escenario
                </h3>
                <p className="text-sm text-muted-foreground">
                  Haz clic en una de las opciones de la izquierda para ver cómo 
                  diferentes configuraciones del alma afectan a la justicia.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

// Glossary Component
function Glossary() {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <p className="text-muted-foreground">
          Diccionario de términos clave para entender la filosofía de Platón
        </p>
      </div>
      
      <Accordion type="single" collapsible className="w-full space-y-2">
        {glossaryData.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4 bg-card">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-primary" />
                <span className="font-medium">{item.term}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                <p className="text-muted-foreground">{item.definition}</p>
                {item.example && (
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs font-medium text-primary mb-1">Ejemplo:</p>
                    <p className="text-sm">{item.example}</p>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

// Main App Component
export default function Home() {
  const [activeTab, setActiveTab] = useState('inicio')

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  El Isomorfismo de Platón
                </h1>
                <p className="text-xs text-muted-foreground">Filosofía 1º de Bachillerato</p>
              </div>
            </div>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
              <TabsList className="grid grid-cols-5 w-full md:w-auto">
                <TabsTrigger value="inicio" className="text-xs md:text-sm">Inicio</TabsTrigger>
                <TabsTrigger value="cuerpo" className="text-xs md:text-sm">Cuerpo</TabsTrigger>
                <TabsTrigger value="mitos" className="text-xs md:text-sm">Mitos</TabsTrigger>
                <TabsTrigger value="simulador" className="text-xs md:text-sm">Simulador</TabsTrigger>
                <TabsTrigger value="glosario" className="text-xs md:text-sm">Glosario</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Introduction Banner */}
        <Card className="mb-8 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950/30 dark:via-orange-950/30 dark:to-yellow-950/30 border-amber-200 dark:border-amber-800">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">El Orden Perfecto</h2>
                <p className="text-muted-foreground">
                  Para Platón, existe un orden perfecto que se repite en distintos ámbitos de la realidad. 
                  Este orden se basa en que cada parte cumpla su función sin invadir a las demás. 
                  A este equilibrio lo llamamos <strong className="text-amber-600">JUSTICIA</strong>. 
                  Lo fascinante es que este orden es el mismo en el alma humana, en el cuerpo y en la ciudad. 
                  <strong> Descubre cómo se conectan.</strong>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tab Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="inicio" className="mt-0">
            <TripleCorrespondence />
          </TabsContent>
          
          <TabsContent value="cuerpo" className="mt-0">
            <BodyArchetype />
          </TabsContent>
          
          <TabsContent value="mitos" className="mt-0">
            <div className="grid gap-6">
              <MythOfTheCave />
              <MythOfTheCharioteer />
              <SimileOfTheLine />
            </div>
          </TabsContent>
          
          <TabsContent value="simulador" className="mt-0">
            <JusticeSimulator />
          </TabsContent>
          
          <TabsContent value="glosario" className="mt-0">
            <Glossary />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12 py-6 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Aplicación educativa sobre el Isomorfismo Estructural en Platón
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Diseñada para estudiantes de 1º de Bachillerato • Filosofía
          </p>
          <p className="text-sm text-muted-foreground mt-3 font-medium">
            Diseñado por Javier Ruiz Gutiérrez (@javiruiz.filosofia)
          </p>
        </div>
      </footer>
    </div>
  )
}
