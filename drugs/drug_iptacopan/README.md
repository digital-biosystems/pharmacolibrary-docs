<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;iptacopan&quot;}]"></div>

# iptacopan

- **generic name:** iptacopan
- **ATC codes:** `L04AJ08`
- **DrugBank:** [DB16200](https://go.drugbank.com/drugs/DB16200) · **PubChem:** none
- **molar mass:** 422.525 g/mol (C25H30N2O4) — DrugBank
- **groups:** approved, investigational

## About

Iptacopan is an immunosuppressant belonging to the complement inhibitor class, indicated for treating paroxysmal nocturnal hemoglobinuria and proteinuria. The medication is administered orally in capsule form. It is authorized for use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q76803684](https://www.wikidata.org/wiki/Q76803684), [Wikipedia](https://en.wikipedia.org/wiki/Iptacopan?oldid=1383468804) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| iptacopan | parent | 422.525 | C25H30N2O4 | DrugBank | — | BurmeisterGetz_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [BurmeisterGetz_2025_nlmixr2lib_healthy](drugs/drug_iptacopan/Iptacopan_BurmeisterGetz2025_nlmixr2lib_healthy.md) | — | nonlinear / manual (no model) | 0 | BurmeisterGetz (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_mild_hepatic](drugs/drug_iptacopan/Iptacopan_BurmeisterGetz2025_nlmixr2lib_mild_hepatic.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_moderate_hepatic](drugs/drug_iptacopan/Iptacopan_BurmeisterGetz2025_nlmixr2lib_moderate_hepatic.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_severe_hepatic](drugs/drug_iptacopan/Iptacopan_BurmeisterGetz2025_nlmixr2lib_severe_hepatic.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Baltcheva_2024_PAGE_Hb](drugs/drug_iptacopan/pd_Baltcheva_2024_PAGE_Hb.md) | hemoglobin ← iptacopan · indirect response — drug stimulates the production of hemoglobin | — | I Baltcheva et al., Do more with less: Model-informed dosin…, PAGE (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=iptacopan).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` substrate, `CYP2D6` substrate, `UGT1A1` substrate, `UGT1A3` substrate | DrugBank actor |
| metabolism | small intestine | `UGT1A1` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CFB (inhibitor), UGT1A8 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:27 | 0:10 | 4/0/0 | 1/0/0 | 0/0/0 | 7,838/1,265 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Baltcheva_2024_PAGE.pdf` | I Baltcheva et al., Do more with less: Model-informed dosin…, PAGE (2024) | popPK | 9 |  |  | The paper describes a population PKPD model for iptacopan with numeric PK sample counts (1577 samples), but specific numeric parameter estimates (CL, V, etc.) are not listed in the provided text, likely residing in the full poster presentation or supplementary figures. |

<sub>queue written 2026-12-07 06:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baltcheva_2024_PAGE | relevant | 9 | 3 | The paper describes a population PKPD model for iptacopan with numeric PK sample counts (1577 samples), but specific numeric parameter estimates (CL, V, etc.) are not listed in the provided text, likely residing in the full poster presentation or supplementary figures. |
| popPK | Baltcheva_2026 | relevant | 7 | 2 | The study reports population PK parameters for iptacopan in humans, but the provided text only lists the half-life range (18.4-25.0 h) and lacks specific numeric values for clearance (CL), volume (V), or absorption rate (ka). |
| PGx | James_2023 | not_relevant | 0 | 0 | The paper describes the ADME and PK properties of iptacopan in healthy volunteers but does not report any pharmacogenomic effects or gene variant associations. |
| PGx | Niazi_2026 | not_relevant | 0 | 0 | The paper discusses iptacopan only in the context of therapeutic alternatives to biologics, but does not report any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Savelieva_2024_PAGE | irrelevant | 0 | 0 | The paper describes a pharmacodynamic (PD) model for hemoglobin response and clinical trial outcomes, but does not report quantitative pharmacokinetic disposition parameters (CL, V, Q, ka) for iptacopan. |
| PGx | Versino_2025 | not_relevant | 0 | 0 | This is a review article on clinical management and patient profiling for PNH that mentions iptacopan's mechanism but does not report pharmacogenomic studies linking gene variants to its pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Biptacopan%5D&amp;body=Drug%3A%20iptacopan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_iptacopan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
