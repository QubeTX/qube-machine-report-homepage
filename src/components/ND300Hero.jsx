import ProductHero from './ProductHero'
import { productHeroes } from './productHeroes'

export default function ND300Hero() {
  return <ProductHero {...productHeroes['/nd300']} docs="/docs/nd300" />
}
