import ProductHero from './ProductHero'
import { productHeroes } from './productHeroes'

export default function Hero() {
  return <ProductHero {...productHeroes['/']} docs="/docs/tr300" />
}
