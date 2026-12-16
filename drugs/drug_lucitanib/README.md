<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lucitanib&quot;}]"></div>

# Lucitanib

- **generic name:** Lucitanib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11845](https://go.drugbank.com/drugs/DB11845) · **PubChem:** [CID 25031915](https://pubchem.ncbi.nlm.nih.gov/compound/25031915)
- **molar mass:** 443.503 g/mol (C26H25N3O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lucitanib">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| lucitanib | parent | 443.503 | C26H25N3O4 | DrugBank | [25031915](https://pubchem.ncbi.nlm.nih.gov/compound/25031915) | Liao_2022 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Liao_2022_nlmixr2lib](drugs/drug_lucitanib/Lucitanib_Liao2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Liao M et al., Population Pharmacokinetic Modeling of…, European journal of drug me… (2022) | [10.1007/s13318-022-00773-w](https://doi.org/10.1007/s13318-022-00773-w) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=lucitanib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: FGFR1 (inhibitor), FGFR2 (inhibitor), FLT1 (inhibitor), FLT4 (inhibitor), KDR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 10:43 | 23:23 | 1/0/0 | 0/0/0 | 0/0/0 | 130,941/36,507 | einfracz / kimi-k3.1-pro | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Soria_2014.pdf` | Soria JC et al., Phase I/IIa study evaluating the safety…, Annals of oncology : offici… (2014) | popPK | 6 | [10.1093/annonc/mdu390](https://doi.org/10.1093/annonc/mdu390) | [25193991](https://pubmed.ncbi.nlm.nih.gov/25193991) | Human phase I/IIa PK study of lucitanib reporting only a half-life range (31-40 h) without an associated volume or any compartmental/population-PK parameter values. |

<sub>queue written 2026-12-16 10:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bello_2013 | irrelevant | 1 | 0 | Preclinical xenograft efficacy study of E-3810 (lucitanib) combinations; pharmacokinetics mentioned only concern paclitaxel tumor/plasma levels with no quantitative lucitanib disposition parameters provided. |
| popPK | Huber_1995 | irrelevant | 0 | 0 | Review of proton pump inhibitors (pantoprazole, omeprazole, lansoprazole) with no lucitanib content and no quantitative PK parameter values. |
| popPK | Ishizaki_1995 | irrelevant | 0 | 0 | The study concerns diazepam pharmacokinetics and interactions with E3810 (rabeprazole) and omeprazole, not lucitanib, and no lucitanib parameter values are provided. |
| popPK | Lew_1998 | irrelevant | 0 | 0 | The study concerns rabeprazole, not lucitanib, and reports no lucitanib pharmacokinetic parameters. |
| popPK | Sala_2011 | irrelevant | 3 | 0 | E-3810 (lucitanib) is the subject drug in a clinical PK application, but the evidence is a bioanalytical method abstract with no numeric disposition parameters (CL, V, ka, half-life) or compartmental model. |
| popPK | Soria_2014 | relevant | 6 | 2 | Human phase I/IIa PK study of lucitanib reporting only a half-life range (31-40 h) without an associated volume or any compartmental/population-PK parameter values. |
| popPK | Soria_2015 | irrelevant | 0 | 0 | no_text gate: only 144 chars of text extracted (&lt; 400) |
| popPK | Takimoto_1995 | irrelevant | 0 | 0 | This is a clinical efficacy study of lansoprazole and other PPIs for H. pylori eradication, with no lucitanib and no pharmacokinetic parameters. |
| popPK | Yasuda_1994 | irrelevant | 0 | 0 | The study concerns E3810 (rabeprazole), not lucitanib, despite reporting human PK parameters. |
| popPK | Zangarini_2014 | irrelevant | 2 | 1 | This is an HPLC-MS/MS bioanalytical method validation reporting tissue concentrations of E-3810 (lucitanib), not quantitative disposition parameters or a PK model. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blucitanib%5D&amp;body=Drug%3A%20lucitanib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lucitanib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
