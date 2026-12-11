<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(S)-Warfarin&quot;}]"></div>

# (S)-Warfarin

- **generic name:** (S)-Warfarin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14055](https://go.drugbank.com/drugs/DB14055) · **PubChem:** none
- **molar mass:** 308.3279 g/mol (C19H16O4) — DrugBank
- **groups:** investigational

## About

**Description.** Warfarin consists of a racemic mixture of two active enantiomers—R- and S- forms—each of which is cleared by different pathways. S-warfarin is 2-5 times more potent than the R-isomer in producing an anticoagulant response.[A7166]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14055">DrugBank DB14055</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| (s)-warfarin | parent | 308.328 | C19H16O4 | DrugBank | — | Hamberg_2007, Lane_2011, Ohara_2014 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states coag_s1, coag_s2, coag_s3, coag_s4, co…</sub> | [Hamberg_2007_nlmixr2lib](drugs/drug_s_warfarin/SWarfarin_Hamberg2007_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hamberg (2007) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 0.0%,…</sub> | [Lane_2011_nlmixr2lib](drugs/drug_s_warfarin/SWarfarin_Lane2011_nlmixr2lib.md) | — | nonlinear / manual (no model) | 3 | Lane (2011) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states npt</sub> | [Ohara_2014_nlmixr2lib](drugs/drug_s_warfarin/SWarfarin_Ohara2014_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Ohara (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=s_warfarin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2C19` substrate, `CYP2C8` substrate, `CYP2C9` substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CYP2C18 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 07:03 | 0:02 | 3/0/0 | 0/0/0 | 0/0/0 | 1,969/135 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 1250 matched, 107 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Matthews_2006_PAGE_2.pdf` | Matthews et al., A population pharmacokinetic model for…, PAGE (2006) | popPK | 9 |  |  | The study uses in silico simulation (Simcyp) to test a modeling methodology, and no specific numeric parameter values (CL, V, etc.) are reported in the provided text or abstract. |

<sub>queue written 2026-12-08 07:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Matthews_2006_PAGE_2 | irrelevant | 9 | 0 | The study uses in silico simulation (Simcyp) to test a modeling methodology, and no specific numeric parameter values (CL, V, etc.) are reported in the provided text or abstract. |
| PGx | Matthews_2006_PAGE_2 | not_relevant | 0 | 0 | The study uses simulated data to test a methodology and concludes that the mixture model failed to assign phenotypes, reporting no successful estimation of the pharmacogenomic effect on PK parameters. |
| popPK | VandeKreeke_2024_PAGE | irrelevant | 2 | 0 | The paper is a PBPK simulation study assessing the sensitivity of CYP probe drugs, where s-warfarin is used as a comparative probe rather than the subject of a PK parameter extraction study, and no specific quantitative PK values for s-warfarin are reported in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bs_warfarin%5D&amp;body=Drug%3A%20s_warfarin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_s_warfarin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
