<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;lenacapavir&quot;}]"></div>

# lenacapavir

- **generic name:** lenacapavir
- **ATC codes:** `J05AX31`
- **DrugBank:** [DB15673](https://go.drugbank.com/drugs/DB15673) · **PubChem:** none
- **molar mass:** 968.28 g/mol (C39H32ClF10N7O5S2) — DrugBank

## About

Lenacapavir is an antiretroviral capsid inhibitor used to treat and prevent HIV/AIDS. It is authorised in the European Union and used in the United States, Canada, and Australia.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q105981469](https://www.wikidata.org/wiki/Q105981469), [Wikipedia](https://en.wikipedia.org/wiki/Lenacapavir?oldid=1384314009) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| lenacapavir | parent | 968.28 | C39H32ClF10N7O5S2 | DrugBank | — | Kim_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_oral, transit1, transit2, transi…</sub> | [Kim_2026_nlmixr2lib](drugs/drug_lenacapavir/Lenacapavir_Kim2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Kim (2026) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Vegas_2025_CD4](drugs/drug_lenacapavir/pd_Vegas_2025_CD4.md) | CD4 + T cells ← lenacapavir · disease-progression model | — | Vegas Rodriguez A et al., Integrated Population Pharmacokinetic-p…, The AAPS journal (2025) | [10.1208/s12248-025-01136-4](https://doi.org/10.1208/s12248-025-01136-4) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [VegasRodriguez_2025_PAGE_CD4](drugs/drug_lenacapavir/pd_VegasRodriguez_2025_PAGE_CD4.md) | CD4+ T cells ← lenacapavir · disease-progression model | — | Alberto Vegas Rodriguez et al., INTEGRATED POPULATION PKPD MODELLING OF…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [VegasRodriguez_2025_PAGE_HIV_RNA](drugs/drug_lenacapavir/pd_VegasRodriguez_2025_PAGE_HIV_RNA.md) | viral RNA ← lenacapavir · disease-progression model | — | Alberto Vegas Rodriguez et al., INTEGRATED POPULATION PKPD MODELLING OF…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Vegas_2025_HIV_RNA](drugs/drug_lenacapavir/pd_Vegas_2025_HIV_RNA.md) | HIV-RNA ← lenacapavir · disease-progression model | — | Vegas Rodriguez A et al., Integrated Population Pharmacokinetic-p…, The AAPS journal (2025) | [10.1208/s12248-025-01136-4](https://doi.org/10.1208/s12248-025-01136-4) |

## ADME sites

Tissue mappings from not captured. Compare drugs in [Sites & interactions](sites?drugs=lenacapavir).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |
| distribution | mammary gland | `ABCG2` inhibitor | not captured |
| distribution | placenta | `ABCB1` inhibitor/substrate | not captured |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |
| metabolism | kidney | `CYP3A5` inhibitor/substrate | not captured |
| metabolism | liver | `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor/substrate, `UGT1A1` substrate | not captured |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor/substrate, `UGT1A1` substrate | not captured |
| excretion | kidney | `ABCB1` inhibitor/substrate | not captured |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 08:43 | 0:09 | 1/0/0 | 4/0/0 | 0/0/0 | 20,005/832 | einfracz / qwen3.8-27b | 6 | 1/5 | 5/1 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Canales_2025 | irrelevant | 4 | 2 | The paper is a medicinal chemistry discovery review that primarily reports in vitro/in silico parameters (predCL, EC50) and qualitative PK characteristics, rather than providing a quantitative population-PK model with CL/V/Q values for lenacapavir. |
| popPK | Imperial_2024_PAGE | relevant | 10 | 4 | The paper describes a population PK model for lenacapavir in humans, providing specific absorption parameters (lag times, bioavailability, phase percentages) but lacks the central disposition parameters (CL, V) typically required for full characterization. |
| popPK | Imperial_2025_PAGE | relevant | 9 | 3 | The paper reports a population PK model for lenacapavir with qualitative covariate effects, but specific numeric parameter values (CL, V, Q, ka) are not listed in the provided text. |
| popPK | Jogiraju_2025 | relevant | 3 | 5 | The study reports non-compartmental pharmacokinetic parameters (Cmax, AUC, Ctrough, Tmax) for lenacapavir in humans, but does not report specific disposition parameters like clearance (CL), volume of distribution (V), or half-life, nor does it provide a compartmental or population-PK model. |
| popPK | Margot_2021 | irrelevant | 0 | 0 | The study reports in-vitro virological susceptibility (EC50) data for HIV mutants, not pharmacokinetic parameters (CL, V, ka) for lenacapavir. |
| popPK | VegasRodriguez_2025_PAGE | relevant | 6 | 0 | The paper describes a population PK model for lenacapavir, but specific quantitative disposition parameters (CL, V, etc.) for lenacapavir are not reported in the text provided. |
| popPK | Vegas_2025 | relevant | 5 | 1 | The study develops a population PK model for lenacapavir, but the specific numeric parameter values (CL, V, etc.) are not listed in the provided evidence text and are referred to in supplementary material or tables not fully reproduced. |
| PGx | Vegas_2025 | not_relevant | 0 | 0 | The paper reports a population PK/PD model for lenacapavir but does not investigate or report any genetic variants or pharmacogenomic factors influencing its parameters. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper focuses on the design of new benzothiazole HIV capsid modulators, and lenacapavir is only mentioned as a comparator for ligand efficiency, with no PK parameters for lenacapavir reported. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study focuses on a novel compound (IC-2i) with lenacapavir only mentioned as a control for activity comparison, not as the subject of PK analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blenacapavir%5D&amp;body=Drug%3A%20lenacapavir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lenacapavir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
