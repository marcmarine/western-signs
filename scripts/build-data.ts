import * as fs from 'fs'
import * as path from 'path'
import { angles } from '../src/data/angles'
import { aspects } from '../src/data/aspects'
import ca from '../src/data/dictionaries/ca'
import de from '../src/data/dictionaries/de'
import fr from '../src/data/dictionaries/fr'
import it from '../src/data/dictionaries/it'
import ptBR from '../src/data/dictionaries/pt-BR'
import en from '../src/data/dictionaries/en'
import es from '../src/data/dictionaries/es'
import decans from '../src/data/decans'
import houses from '../src/data/houses'
import planets from '../src/data/planets'
import signs from '../src/data/signs'

const outputDir: string = path.resolve(import.meta.dir, '..', 'dist')

// Each language goes in its own file, so a project only loads the ones it uses
export const labels = { en, es, ca, de, fr, it, 'pt-BR': ptBR }

// Values are ids; the files in `labels` translate them
export function createData() {
  return {
    signs: Object.values(signs),
    decans,
    planets: Object.values(planets),
    houses,
    angles,
    aspects
  }
}

function writeJSON(file: string, content: unknown) {
  const filePath = path.join(outputDir, file)

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, `${JSON.stringify(content, null, 2)}\n`)
}

if (import.meta.main) {
  writeJSON('data.json', createData())

  for (const [language, dictionary] of Object.entries(labels)) {
    writeJSON(`locale/${language}.json`, dictionary)
  }
}
