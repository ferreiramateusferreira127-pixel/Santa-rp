# Santa RP — créditos de modelos 3D

Os modelos abaixo são carregados em runtime como arquivos GLB externos. Os modelos-base e suas texturas estão publicados sob **CC0 1.0 Universal**, permitindo uso, modificação e redistribuição sem atribuição obrigatória.

| Arquivo/modelo | Uso no jogo | Fonte | Licença |
|---|---|---|---|
| Realistic City Building | Prédios do centro | https://mint.gg/free-3d-models/realistic-city-building | CC0 1.0 |
| Realistic House | Casas do bairro residencial | https://mint.gg/free-3d-models/realistic-house | CC0 1.0 |

## Observações técnicas

- Formato: GLB (glTF 2.0), com texturas incorporadas.
- O jogo baixa cada modelo uma vez e cria cópias para reduzir downloads repetidos.
- É necessária conexão com a internet para buscar esses arquivos.
- Os prédios de geometria já existentes permanecem como fallback caso o servidor externo não responda.
- Os modelos são estáticos; colisão é habilitada nas malhas importadas.
- Antes de ampliar a cidade, testar carregamento, escala, colisões e desempenho em aparelho Android real.

Licenças e fatos dos modelos foram conferidos nas páginas oficiais dos arquivos em 25/12/2026.


## Modelos GLB adicionados ao distrito inicial

- Kit Cidade Low Poly, de kayquer: variantes detalhadas/PBR de casa média, prédio de apartamentos e ipê-amarelo (`variants/detail/...`). Licença CC0 1.0; uso e redistribuição permitidos. Repositório: https://github.com/kayquer/kit-cidade-lowpoly
