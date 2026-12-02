import ProductHero from './ProductHero'
import { productHeroes } from './productHeroes'

export default function SD300Hero() {
  return <ProductHero {...productHeroes['/sd300']} docs="/docs/sd300" />
}
