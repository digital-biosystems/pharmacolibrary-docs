<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;2,5-Dimethoxyamphetamine&quot;}]"></div>

# 2,5-Dimethoxyamphetamine

- **generic name:** 2,5-Dimethoxyamphetamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01465](https://go.drugbank.com/drugs/DB01465) · **PubChem:** [CID 62787](https://pubchem.ncbi.nlm.nih.gov/compound/62787)
- **molar mass:** 195.2582 g/mol (C11H17NO2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/2%2C5-Dimethoxyamphetamine">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:46 | 1:47 | 0/0/0 | 0/0/0 | 0/0/0 | 55,608/4,716 | einfracz / qwen4.0-35b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 32 matched, 31 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pierce_1989.pdf` | Pierce PA et al., Evidence for distinct 5-hydroxytryptami…, Journal of neurochemistry (1989) | pd | 4 | [10.1111/j.1471-4159.1989.tb09171.x](https://doi.org/10.1111/j.1471-4159.1989.tb09171.x) | [2911036](https://www.ncbi.nlm.nih.gov/pubmed/2911036) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-16 13:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmmed_2026 | irrelevant | 0 | 0 | This paper studies schaftoside as an antiemetic in chicks; 25-dimethoxyamphetamine is not mentioned or studied at all. |
| popPK | Al-Reasi_2016 | irrelevant | 0 | 0 | This paper studies dissolved organic matter effects on zebrafish ionoregulation physiology; 25_dimethoxyamphetamine is not mentioned or studied at all. |
| popPK | Bamburowicz-Klimkowska_2007 | irrelevant | 0 | 0 | This paper studies domperidone pharmacokinetics in rats with P-glycoprotein inhibitors; 25-dimethoxyamphetamine is not mentioned or studied at all. |
| popPK | Delliou_1983 | irrelevant | 0 | 0 | This is a review/forensic chemistry paper about 4-bromo-2,5-dimethoxyamphetamine (a different compound), with no pharmacokinetic parameters reported. |
| popPK | Eckler_2002 | irrelevant | 1 | 0 | This is a behavioral pharmacology study of DOM stimulus control and drug interactions; no quantitative PK parameters (CL, V, Q, ka, half-life) are reported for 25_dimethoxyamphetamine. |
| PGx | Ewald_2008 | not_relevant | 0 | 0 | The paper studies CYP2D6 inhibition by 2,5-dimethoxyamphetamine derivatives but does not examine how any gene variant, genotype, or phenotype affects a PK or PD parameter of the drug; it only reports in-vitro enzyme kinetics without any pharmacogenomic comparison. |
| popPK | Hesp_2007 | irrelevant | 0 | 0 | This paper studies domoic acid-induced seizures in rats; 25_dimethoxyamphetamine is not mentioned or studied at all. |
| popPK | Hurst_2010 | irrelevant | 0 | 0 | This paper is about personality assessment in kidney donors and has nothing to do with 25_dimethoxyamphetamine or pharmacokinetics. |
| popPK | Juraeva_2022 | irrelevant | 0 | 0 | This paper is about a modified Tesla micromixer for fluid mixing and has nothing to do with 25-dimethoxyamphetamine or pharmacokinetics. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | This paper is about bio-adhesive hydrogels for dental erosion protection and has nothing to do with 25_dimethoxyamphetamine or any pharmacokinetic study. |
| popPK | Luippold_1998 | irrelevant | 0 | 0 | This paper studies renal effects of dopamine in rats and has nothing to do with 25_dimethoxyamphetamine; no PK parameters for the target drug are present. |
| popPK | Maher_2016 | irrelevant | 0 | 0 | The paper concerns tyrosine kinase inhibitors, corticosteroids, and antiemetics in rats; 25_dimethoxyamphetamine is not mentioned or studied at all. |
| popPK | Maher_2017 | irrelevant | 0 | 0 | The paper studies neratinib, pelitinib, and apigenin in rat plasma; 25_dimethoxyamphetamine is not mentioned or studied at all. |
| popPK | Nikkilä_2001 | irrelevant | 0 | 0 | This paper studies pyrene toxicokinetics in Daphnia magna, not 25_dimethoxyamphetamine; the drug is entirely absent from this evidence. |
| popPK | Pierce_1989 | irrelevant | 0 | 0 | This is an in-vitro receptor binding study of 5-HT2 sites using [3H]DOB as a radioligand; no pharmacokinetic parameters for 25-dimethoxyamphetamine are reported. |
| popPK | Prelusky_1985 | irrelevant | 0 | 0 | This paper studies deoxynivalenol (DON), a mycotoxin, in sheep; 25_dimethoxyamphetamine is not mentioned or studied anywhere in the evidence. |
| popPK | Prelusky_1987 | irrelevant | 0 | 0 | This paper studies deoxynivalenol (DON), a mycotoxin, in sheep — it has nothing to do with 25_dimethoxyamphetamine. |
| popPK | Rahman_2025 | irrelevant | 0 | 0 | This paper studies D-pinitol's anti-emetic effects in chicks and does not involve 25_dimethoxyamphetamine or any pharmacokinetic parameters. |
| popPK | Silverman_1999 | irrelevant | 0 | 0 | This is a review on multidrug-resistance transporters (P-gp, MRP) with no mention of 25-dimethoxyamphetamine and no quantitative PK parameters. |
| popPK | Sun_2022 | irrelevant | 0 | 0 | This paper is about deoxynivalenol (DON), a mycotoxin, and has nothing to do with 25_dimethoxyamphetamine. |
| popPK | Sánchez-Marín_2016 | irrelevant | 0 | 0 | This paper is about copper bioaccumulation in mussels (Mytilus edulis) and has nothing to do with 25_dimethoxyamphetamine. |
| popPK | Trout_2024 | irrelevant | 0 | 0 | This is a historical account of DOM/STP's origin; it explicitly states that pharmacokinetics were never established and contains no quantitative PK parameters. |
| popPK | Varamogianni-Mamatsi_2023 | irrelevant | 0 | 0 | This paper studies uptake of aquaculture pollutants by marine sponges; 25_dimethoxyamphetamine is not mentioned or studied at all. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | This paper is about deep sea water-dissolved organic matter effects on hyperlipidemia in hamsters; 25_dimethoxyamphetamine is not mentioned or studied at all. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B25_dimethoxyamphetamine%5D&amp;body=Drug%3A%2025_dimethoxyamphetamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_25_dimethoxyamphetamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
