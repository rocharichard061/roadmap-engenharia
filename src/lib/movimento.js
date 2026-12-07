// Configuração única do GSAP e tokens de movimento.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const DURACAO = {
  tela: 0.18, // entrada de tela
  marcacao: 0.2, // ✓ e barra de progresso
}

export const SEM_MOVIMENTO = '(prefers-reduced-motion: reduce)'

export function prefereMenosMovimento() {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.(SEM_MOVIMENTO).matches)
}

let agendado = 0
/** Recalcula o ScrollTrigger depois que a altura da página muda (troca de tela). */
export function atualizarScroll() {
  cancelAnimationFrame(agendado)
  agendado = requestAnimationFrame(() => ScrollTrigger.refresh())
}

export { gsap, ScrollTrigger, useGSAP }
