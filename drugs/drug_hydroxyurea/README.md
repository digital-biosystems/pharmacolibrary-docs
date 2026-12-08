<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hydroxyurea&quot;}]"></div>

# Hydroxyurea

- **generic name:** Hydroxyurea
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01005](https://go.drugbank.com/drugs/DB01005) · **PubChem:** [CID 3657](https://pubchem.ncbi.nlm.nih.gov/compound/3657)
- **molar mass:** 76.0547 g/mol (CH4N2O2) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Hydroxyurea is a non-alkylating antineoplastic agent that was first synthesized in 1869 but was not characterized biologically until 1928.[A262596] It was first approved by the FDA in 1998 for the treatment of sickle cell anemia in adults.[A262601] Although clinical evidence on the efficacy of hydroxyurea in certain conditions exists, hydroxyurea is used sparingly in clinical settings, largely due to lack of knowledge and adherence, the need for therapeutic monitoring, and serious side effects of secondary cancer and birth defects.[A262606]

**Indication.** Hydroxyurea is indicated to reduce the frequency of painful crises and to reduce the need for blood transfusions in adult and pediatric patients, 9 months of age and older, with sickle cell anemia with recurrent moderate to severe painful crises.[L41150,L47137]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01005">DrugBank DB01005</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| hydroxyurea | parent | 76.0547 | CH4N2O2 | DrugBank | [3657](https://pubchem.ncbi.nlm.nih.gov/compound/3657) | Lezzar_2017_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lezzar_2017_PAGE_reference](drugs/drug_hydroxyurea/Hydroxyurea_Lezzar2017_reference.md) | — | 2-compartment (no model) | 5 | Lezzar S. et al., Population pharmacokinetics and pharmac…, PAGE (2017) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lezzar_2017_PAGE_HbF](drugs/drug_hydroxyurea/pd_Lezzar_2017_PAGE_HbF.md) | HbF% ← hydroxyurea · indirect response — drug stimulates the production of HbF% | — | Lezzar S. et al., Population pharmacokinetics and pharmac…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lezzar_2017_PAGE_MCV](drugs/drug_hydroxyurea/pd_Lezzar_2017_PAGE_MCV.md) | mean corpuscular volume ← hydroxyurea · indirect response — drug inhibits the loss of mean corpuscular volume | — | Lezzar S. et al., Population pharmacokinetics and pharmac…, PAGE (2017) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 17:59 | 0:49 | 1/0/0 | 2/0/0 | 0/0/0 | 16,052/6,871 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 49 matched, 10 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lezzar_2017_PAGE.pdf` | Lezzar S. et al., Population pharmacokinetics and pharmac…, PAGE (2017) | popPK | 10 |  |  | The paper provides a complete population PK model for hydroxyurea in humans with all quantitative parameters (CL/F, V2/F, Q, V3/F, Ka) explicitly stated in the results. |

<sub>queue written 2026-12-07 17:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Mwesigwa_2026_PAGE | relevant | 6 | 3 | The paper is a PBPK simulation that reports exposure (AUC) for hydroxyurea, which supports but does not explicitly provide standard disposition parameter values like CL or Vd. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhydroxyurea%5D&amp;body=Drug%3A%20hydroxyurea%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hydroxyurea%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 17:58 UTC</sub>
