import { FREE_CONNECTIONS, money, paidTierPrices } from "@/lib/pricing"

const firstPaid = money("BRL", paidTierPrices("BRL")[0])

export const offerPt = {
  signup: "Começar grátis",
  summary: `Grátis até ${FREE_CONNECTIONS} conexões, sem prazo. Sem cartão de crédito.`,
  question: "O plano grátis tem prazo?",
  answer: `Não. Você pode usar até ${FREE_CONNECTIONS} conexões grátis pelo tempo que quiser, sem cadastrar cartão. Se decidir assinar, as ${FREE_CONNECTIONS} primeiras continuam grátis. No Brasil, a ${FREE_CONNECTIONS + 1}ª conexão custa ${firstPaid} por mês.`,
}
