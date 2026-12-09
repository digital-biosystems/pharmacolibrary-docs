<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V03A&quot;,&quot;href&quot;:&quot;atc/V03A.md&quot;},{&quot;label&quot;:&quot;deferasirox&quot;}]"></div>

# deferasirox

- **generic name:** deferasirox
- **ATC codes:** `V03AC03`
- **DrugBank:** [DB01609](https://go.drugbank.com/drugs/DB01609) · **PubChem:** [CID 5493381](https://pubchem.ncbi.nlm.nih.gov/compound/5493381)
- **molar mass:** 373.3615 g/mol (C21H15N3O4) — DrugBank
- **groups:** approved, investigational

## About

Deferasirox is an iron chelating agent used to treat chronic iron overload caused by long-term blood transfusions in patients with conditions like beta-thalassemia and other anemias. It is given orally in tablet or granule forms. It is authorized in the European Union and listed as an essential medicine, though some manufacturers have recently discontinued their products.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q5251502](https://www.wikidata.org/wiki/Q5251502), [Wikipedia](https://en.wikipedia.org/wiki/Deferasirox?oldid=1329248849) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| deferasirox | parent | 373.361 | C21H15N3O4 | DrugBank | [5493381](https://pubchem.ncbi.nlm.nih.gov/compound/5493381) | Sakares_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cfe, sfe, complex</sub> | [Sakares_2025_nlmixr2lib](drugs/drug_deferasirox/Deferasirox_Sakares2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Sakares (2025) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Khan_2025_PAGE_ferritin](drugs/drug_deferasirox/pd_Khan_2025_PAGE_ferritin.md) | serum ferritin biomarker turnover ← deferasirox | — | Anisa Khan et al., Exploring the implications of poor acce…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Borella_2017_PAGE_SF](drugs/drug_deferasirox/pd_Borella_2017_PAGE_SF.md) | serum ferritin ← deferasirox · direct Emax (saturable) effect | — | Elisa Borella et al., Paediatric trial design optimization us…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Borella_2022_FERRITIN](drugs/drug_deferasirox/pd_Borella_2022_FERRITIN.md) | serum ferritin biomarker turnover ← deferasirox | — | Borella E et al., Characterisation of individual ferritin…, British journal of clinical… (2022) | [10.1111/bcp.15290](https://doi.org/10.1111/bcp.15290) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=deferasirox).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | `UGT1A9` inhibitor | DrugBank actor |
| metabolism | liver | `CYP1A2` inhibitor, `CYP2C8` inhibitor, `CYP3A4` inducer, `UGT1A1` inhibitor/substrate, `UGT1A3` inhibitor, `UGT1A9` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer, `UGT1A1` inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: Iron (chelator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 17:43 | 0:14 | 1/0/0 | 3/0/0 | 0/0/0 | 8,862/1,296 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Borella_2017_PAGE.pdf` | Elisa Borella et al., Paediatric trial design optimization us…, PAGE (2017) | popPK | 8 |  |  | The paper develops and applies a population PK model for deferasirox (2-compartment, allometric scaling on CL/V), which is directly relevant, but the specific numeric parameter values (e.g., typical CL, V1) are not listed in the provided text; the methods state the model was developed using "published data from several PK studies" and references [7-11] are not included, so the quantitative values are not extractable from this evidence alone. |

<sub>queue written 2026-12-07 17:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baiardi_2024_PAGE | relevant | 10 | 3 | The paper reports a population PK model for deferasirox in pediatric patients, but the specific numeric parameter values (CL, V, etc.) are not listed in the text, likely residing in poster figures or supplementary material not provided. |
| popPK | Borella_2017_PAGE | relevant | 8 | 2 | The paper develops and applies a population PK model for deferasirox (2-compartment, allometric scaling on CL/V), which is directly relevant, but the specific numeric parameter values (e.g., typical CL, V1) are not listed in the provided text; the methods state the model was developed using "published data from several PK studies" and references [7-11] are not included, so the quantitative values are not extractable from this evidence alone. |
| popPK | Borella_2022 | irrelevant | 2 | 1 | This is a drug–disease (ferritin/iron turnover) PD model; deferasirox PK is only cited from a prior publication, and no deferasirox CL/V/ka values appear in the evidence. |
| popPK | Essmann_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for busulfan (the subject drug of the PK analysis), while deferasirox acts only as a co-administered agent affecting busulfan clearance, not as the subject of the PK modeling. |
| PGx | Essmann_2022 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction between deferasirox and busulfan, not a pharmacogenomic effect of deferasirox. |
| popPK | Galeotti_2021 | relevant | 9 | 4 | A population PK model (one-compartment, F1, ka, CL, V with covariates) for deferasirox in children is presented, but the actual numeric parameter estimates are in Table 3/equations not fully provided in the evidence. |
| popPK | Khan_2025_PAGE | irrelevant | 2 | 1 | The paper is an in-silico simulation study on adherence that reports derived exposure metrics (AUC, Cmax) rather than structural pharmacokinetic parameters (CL, V, ka) or a primary population PK model derivation for deferasirox. |
| popPK | Peppe_2024 | irrelevant | 0 | 0 | This is a nanoparticle formulation/efficacy study of deferasirox with no PK disposition parameters (no CL, V, half-life, or population-PK model); only release kinetics and biodistribution imaging. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdeferasirox%5D&amp;body=Drug%3A%20deferasirox%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_deferasirox%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
