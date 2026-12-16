<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;firmonertinib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Firmonertinib_Zou2022_reference&quot;,&quot;label&quot;:&quot;Zou_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_firmonertinib/Firmonertinib_Zou2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Liu_2020_CYP3A4_mRNA&quot;,&quot;label&quot;:&quot;Liu_2020 \u00b7 CYP3A4 mRNA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_firmonertinib/pd_Liu_2020_CYP3A4_mRNA.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# firmonertinib

- **generic name:** firmonertinib
- **ATC codes:** `L01EB12`
- **DrugBank:** [DB16087](https://go.drugbank.com/drugs/DB16087) · **PubChem:** none
- **molar mass:** 568.605 g/mol (C28H31F3N8O2) — DrugBank

## About

Firmonertinib is an epidermal growth factor receptor antagonist used to treat non-small cell lung cancer.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q140641519](https://www.wikidata.org/wiki/Q140641519), [Wikipedia](https://en.wikipedia.org/wiki/Firmonertinib?oldid=1375970303) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| firmonertinib | parent | 568.605 | C28H31F3N8O2 | DrugBank | — | Zou_2022 |
| furmonertinib | parent | 568.605 | C28H31F3N8O2 | DrugBank | — | Zou_2022 |
| AST5902 | metabolite | 554.577 | C27H29F3N8O2 | PubChem | [146405881](https://pubchem.ncbi.nlm.nih.gov/compound/146405881) | Zou_2022 |

## Start here

> **Zou_2022_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> NSCLC patients and healthy volunteers, n = 54. [Run it in the simulator](drugs/drug_firmonertinib/Firmonertinib_Zou2022_reference.md?tab=Simulation) · [record](drugs/drug_firmonertinib/Firmonertinib_Zou2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, central_ast5902, p…</sub> | [Zou_2022_nlmixr2lib](drugs/drug_firmonertinib/Firmonertinib_Zou2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Zou HX et al., Effect of autoinduction and food on the…, Acta pharmacologica Sinica (2022) | [10.1038/s41401-021-00798-y](https://doi.org/10.1038/s41401-021-00798-y) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [↳ reference](drugs/drug_firmonertinib/Firmonertinib_Zou2022_reference.md) | ▶ model + simulator | 2-compartment, oral | 9 (+3 cov.) |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Liu_2020_CYP3A4_mRNA](drugs/drug_firmonertinib/pd_Liu_2020_CYP3A4_mRNA.md) | CYP3A4 mRNA expression ← Alflutinib · direct Emax (saturable) effect | ▶ model + simulator | Liu XY et al., Alflutinib (AST2818), primarily metabol…, Acta pharmacologica Sinica (2020) | [10.1038/s41401-020-0389-3](https://doi.org/10.1038/s41401-020-0389-3) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=firmonertinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: EGFR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 21:11 | 0:04 | 2/0/0 | 1/0/0 | 0/0/0 | 4,447/153 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study is an in-vitro metabolic and enzyme induction investigation of alflutinib (AST2818), not firmonertinib, and does not report quantitative pharmacokinetic parameters for the target drug. |
| PGx | Liu_2020 | not_relevant | 0 | 0 | The study focuses on alflutinib (not firmonertinib) and investigates CYP3A4 enzyme induction potential rather than the impact of specific genetic variants (genotypes) on PK/PD parameters. |
| popPK | Shi_2020 | irrelevant | 0 | 0 | The paper studies alflutinib, not firmonertinib. |
| PGx | Shi_2020 | not_relevant | 0 | 0 | The text describes the pharmacokinetics and efficacy of a different drug (Alflutinib) and does not contain data on firmonertinib or gene-drug interactions. |
| PGx | Zou_2022 | not_relevant | 0 | 0 | The paper characterizes nonstationary PK (autoinduction) and non-genetic covariates (food, body weight, ALP) but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfirmonertinib%5D&amp;body=Drug%3A%20firmonertinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_firmonertinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 12:51 UTC</sub>
