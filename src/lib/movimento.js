// Configuração única do GSAP e tokens de movimento compartilhados.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const DURACAO = {
  curta: 0.18, // feedback de toque
  media: 0.32, // abrir card, trocar tela
  saida: 0.22, // recolher (≈ 70% da entrada)
  longa: 0.45, // entrada inicial
}

export const CURVA = {
  entrada: 'power2.out',
  saida: 'power2.in',
  destaque: 'back.out(2)',
}

export const SEM_MOVIMENTO = '(prefers-reduced-motion: reduce)'
export const COM_MOVIMENTO = '(prefers-reduced-motion: no-preference)'

export function prefereMenosMovimento() {
  return typeof window !== 'undefined' && window.matchMedia?.(SEM_MOVIMENTO).matches
}

let agendado = 0
/** Recalcula as posições do ScrollTrigger depois que a altura da página muda. */
export function atualizarScroll() {
  cancelAnimationFrame(agendado)
  agendado = requestAnimationFrame(() => ScrollTrigger.refresh())
}

export { gsap, ScrollTrigger, useGSAP }
