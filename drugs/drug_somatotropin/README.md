<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Somatotropin&quot;}]"></div>

# Somatotropin

- **generic name:** Somatotropin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00052](https://go.drugbank.com/drugs/DB00052) · **PubChem:** none
- **groups:** approved, investigational

## About

**Description.** Human growth hormone (HGH), also known as somatotropin, is a peptide hormone that is synthesized and secreted by the somatotropic cells of the anterior pituitary gland.[A228183] Growth hormone plays an essential role in growth regulation during childhood as well as other basal metabolic functions, muscle and fat mass regulation, blood glucose level regulation, and lipid regulation in both children and adults.[A228183, L31508] Synthesized in a strain of _Escherichia coli_, recombinant HGH is a polypeptide hormone that contains 191 amino acid residues with a molecular weight of 22 kDa. It has an identical primary protein structure to endogenous human growth hormone.[A228188] Recombinant HGH has been commercially available since 1985 after its development by Genentech. [Somatrem] was the first available recombinant HGH and was largely replaced by somatropin, another form of recombinant HGH.[A228183] 

Growth hormone therapy is approved for various disorders of growth hormone deficiency, growth failure, or short stature including Turner syndrome, chronic renal insufficiency before transplantation, Prader-Willi syndrome, a history of fetal growth restriction, short stature homeobox (SHOX) haploinsufficiency, Noonan syndrome, idiopathic short stature, and adult- or childhood-onset growth hormone deficiency.[A228188] Recombinant growth hormone is available as a subcutaneous injection for children and adults under a wide variety of brand names.

**Indication.** Somatotropin is indicated for the treatment of pediatric patients who have growth failure due to an inadequate secretion of endogenous growth hormone, short stature associated with Turner syndrome, Prader-Willi syndrome (PWS), idiopathic short stature (ISS), short stature or growth failure in short stature homeobox-containing gene (SHOX) deficiency, and short stature born small for gestational age (SGA).[L31513, L31518] It is indicated for the treatment of growth failure in children associated with chronic kidney disease up to the time of renal transplantation.[L31523]

It is also indicated for adults with adult-onset growth hormone deficiency, either alone or associated with multiple hormone deficiencies (hypopituitarism), as a result of pituitary disease, hypothalamic disease, surgery, radiation therapy, or trauma. It is also used to treat childhood-onset growth hormone deficiency in adults due to congenital, genetic, acquired, or idiopathic causes.[L31518]

Somatotropin is indicated for the treatment of wasting or cachexia in patients with human immunodeficiency virus (HIV) who are receiving antiretroviral therapy to increase lean body mass and body weight and improve physical endurance.[L31498]

Somatotropin is indicated for the treatment of short bowel syndrome in adult patients receiving specialized nutritional support.[L31493]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00052">DrugBank DB00052</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Klitgaard_2007_PAGE_reference](drugs/drug_somatotropin/Somatotropin_Klitgaard2007_reference.md) | — | 1-compartment (no model) | 1 | T Klitgaard et al., Population Pharmacokinetic Model for Hu…, PAGE (2007) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=somatotropin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` inducer, `CYP2C19` inhibitor | DrugBank actor |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: GHR (target), PRLR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:30 | 0:34 | 1/0/0 | 0/0/0 | 0/0/0 | 14,873/3,998 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Klitgaard_2007_PAGE.pdf` | T Klitgaard et al., Population Pharmacokinetic Model for Hu…, PAGE (2007) | popPK | 10 |  |  | The paper reports a population PK model for human growth hormone (somatotropin) with specific numeric parameter values (Vd, absorption/elimination rates) for human subjects. |

<sub>queue written 2026-12-08 06:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dubois_2010_PAGE_2 | irrelevant | 8 | 0 | The paper describes a pharmacokinetic study of somatotropin (growth hormone) in humans, but the extracted evidence does not contain any specific numeric parameter values (CL, V, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsomatotropin%5D&amp;body=Drug%3A%20somatotropin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_somatotropin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 06:30 UTC</sub>
