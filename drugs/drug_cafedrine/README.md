<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01C&quot;,&quot;href&quot;:&quot;atc/C01C.md&quot;},{&quot;label&quot;:&quot;cafedrine&quot;}]"></div>

# cafedrine

- **generic name:** cafedrine
- **ATC codes:** `C01CA21`
- **DrugBank:** [DB12926](https://go.drugbank.com/drugs/DB12926) · **PubChem:** [CID 5489638](https://pubchem.ncbi.nlm.nih.gov/compound/5489638)
- **molar mass:** 357.414 g/mol (C18H23N5O3) — DrugBank
- **groups:** investigational

## About

Cafedrine is an adrenergic and dopaminergic cardiac stimulant used to treat low blood pressure in people with hypotension. It is an investigational drug that was marketed in Europe, South Africa, and Indonesia, though it has faced concern as a potential doping agent.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q5017121](https://www.wikidata.org/wiki/Q5017121), [Wikipedia](https://en.wikipedia.org/wiki/Cafedrine?oldid=1385832255) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cafedrine | parent | 357.414 | C18H23N5O3 | DrugBank | [5489638](https://pubchem.ncbi.nlm.nih.gov/compound/5489638) | Dings_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_kpd, effect_slow1, effect_slow2,…</sub> | [Dings_2026_nlmixr2lib_theodrenaline_ephedrine](drugs/drug_cafedrine/Cafedrine_Dings2026_nlmixr2lib_theodrenaline_ephedrine.md) | — | nonlinear / manual (no model) | 0 | Dings C et al., Pharmacometric Analysis of Cafedrine/Th…, Pharmaceutics (2026) | [10.3390/pharmaceutics18030296](https://doi.org/10.3390/pharmaceutics18030296) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Dings_2024_reference](drugs/drug_cafedrine/Cafedrine_Dings2024_reference.md) | — | 1-compartment (no model) | 0 | Dings C et al., Population kinetic/pharmacodynamic mode…, British journal of clinical… (2024) | [10.1111/bcp.16083](https://doi.org/10.1111/bcp.16083) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Dings_2024_DBP](drugs/drug_cafedrine/pd_Dings_2024_DBP.md) | diastolic blood pressure ← cafedrine · direct Emax (saturable) effect | — | Dings C et al., Population kinetic/pharmacodynamic mode…, British journal of clinical… (2024) | [10.1111/bcp.16083](https://doi.org/10.1111/bcp.16083) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Dings_2024_HR](drugs/drug_cafedrine/pd_Dings_2024_HR.md) | heart rate ← cafedrine · direct Emax (saturable) effect | — | Dings C et al., Population kinetic/pharmacodynamic mode…, British journal of clinical… (2024) | [10.1111/bcp.16083](https://doi.org/10.1111/bcp.16083) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Dings_2024_SBP](drugs/drug_cafedrine/pd_Dings_2024_SBP.md) | systolic blood pressure ← cafedrine · direct Emax (saturable) effect | — | Dings C et al., Population kinetic/pharmacodynamic mode…, British journal of clinical… (2024) | [10.1111/bcp.16083](https://doi.org/10.1111/bcp.16083) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Dings_2026_HR](drugs/drug_cafedrine/pd_Dings_2026_HR.md) | Heart rate ← cafedrine/theodrenaline · direct Emax (saturable) effect | — | Dings C et al., Pharmacometric Analysis of Cafedrine/Th…, Pharmaceutics (2026) | [10.3390/pharmaceutics18030296](https://doi.org/10.3390/pharmaceutics18030296) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Dings_2026_MAP](drugs/drug_cafedrine/pd_Dings_2026_MAP.md) | Mean arterial pressure ← cafedrine/theodrenaline · direct Emax (saturable) effect | — | Dings C et al., Pharmacometric Analysis of Cafedrine/Th…, Pharmaceutics (2026) | [10.3390/pharmaceutics18030296](https://doi.org/10.3390/pharmaceutics18030296) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Dings_2026_SBP](drugs/drug_cafedrine/pd_Dings_2026_SBP.md) | Systolic blood pressure ← cafedrine/theodrenaline · direct Emax (saturable) effect | — | Dings C et al., Pharmacometric Analysis of Cafedrine/Th…, Pharmaceutics (2026) | [10.3390/pharmaceutics18030296](https://doi.org/10.3390/pharmaceutics18030296) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-06 04:31 | 1:59 | 1/1/0 | 6/0/0 | 0/0/0 | 68,335/3,145 | ollama / qwen3.8:27b-mtp-q8_0 | 4 | 1/4 | 3/1 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dings_2024 | irrelevant | 2 | 2 | The study develops a kinetic/pharmacodynamic (K/PD) model for hemodynamic effects (BP, HR) rather than a pharmacokinetic model, explicitly stating that volume of distribution was fixed to 1 due to lack of PK data, and does not report standard PK parameters like clearance or volume for cafedrine. |
| popPK | Dings_2026 | irrelevant | 2 | 2 | The study explicitly states that no pharmacokinetic samples were obtained and the kinetic parameters (CL, V) are from a hypothetical K/PD model with V fixed to 1 L, not true disposition parameters. |
| popPK | Heller_2015 | irrelevant | 0 | 0 | The study reports pharmacodynamic endpoints (time to MAP increase, dose-response) rather than pharmacokinetic parameters (CL, V, ka, t1/2). |
| popPK | Kloth_2017 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic investigation of contractile force and tension, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Simon_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of various antibiotics and analgesics (linezolid, meropenem, etc.) in obese patients, but does not mention or study cafedrine. |
| PD | Simon_2019 | not_relevant | 0 | 0 | The paper is a study protocol for a PK trial and does not report any results, data, or PD parameters for cafedrine or any other drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcafedrine%5D&amp;body=Drug%3A%20cafedrine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cafedrine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 04:29 UTC</sub>
