<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Malpighia emarginata extract&quot;}]"></div>

# Malpighia emarginata extract

- **generic name:** Malpighia emarginata extract
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16545](https://go.drugbank.com/drugs/DB16545) · **PubChem:** none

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
| 2026-12-14 15:30 | 4:53 | 0/0/0 | 0/0/0 | 0/0/0 | 118,296/2,631 | einfracz / qwen3.8-27b | 3 | 3/0 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 13 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Correia_2012.pdf` | Correia RT et al., Bioactive compounds and phenolic-linked…, Food science and technology… (2012) | pd | 4 | [10.1177/1082013211433077](https://doi.org/10.1177/1082013211433077) | [23014856](https://www.ncbi.nlm.nih.gov/pubmed/23014856) | metadata signals extractable PD data (IC50) |
| `Hoelscher_2024.pdf` | Hoelscher H et al., Antioxidant activity of rosemary extrac…, Journal of food science and… (2024) | pd | 4 | [10.1007/s13197-023-05815-y](https://doi.org/10.1007/s13197-023-05815-y) | [38192704](https://www.ncbi.nlm.nih.gov/pubmed/38192704) | metadata signals extractable PD data (IC50) |
| `Kemsawasd_2026.pdf` | Kemsawasd V et al., Evaluation of the underutilized Malpigh…, Food & function (2026) | pd | 4 | [10.1039/d5fo03782d](https://doi.org/10.1039/d5fo03782d) | [41944642](https://www.ncbi.nlm.nih.gov/pubmed/41944642) | metadata signals extractable PD data (IC50) |
| `Liu_2013.pdf` | Liu JQ et al., Norfriedelins A-C with acetylcholineste…, Organic letters (2013) | pd | 4 | [10.1021/ol4003702](https://doi.org/10.1021/ol4003702) | [23484960](https://www.ncbi.nlm.nih.gov/pubmed/23484960) | metadata signals extractable PD data (IC50) |
| `Petry_2024.pdf` | Petry JM et al., Plasticizer concentration effect on fil…, Food chemistry (2024) | pd | 4 | [10.1016/j.foodchem.2023.137977](https://doi.org/10.1016/j.foodchem.2023.137977) | [37976874](https://www.ncbi.nlm.nih.gov/pubmed/37976874) | metadata signals extractable PD data (concentrationeffect) |

<sub>queue written 2026-12-14 15:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aquino_2026 | irrelevant | 0 | 0 | The paper is a narrative review of phytochemical composition and biological effects (antioxidant, anti-inflammatory) of acerola, containing no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Correia_2012 | irrelevant | 0 | 0 | The study is an in-vitro analysis of bioactive compounds and antioxidant/enzymatic inhibition, containing no pharmacokinetic data. |
| popPK | Gondim_2025 | irrelevant | 0 | 0 | The paper is a soil science study on biological attributes in the Caatinga region and contains no pharmacokinetic data for malpighia_emarginata_extract. |
| popPK | Hoelscher_2024 | irrelevant | 0 | 0 | The study evaluates the antioxidant activity of extracts in sausage (food science) and does not report any pharmacokinetic parameters for malpighia_emarginata_extract. |
| popPK | Kemsawasd_2026 | irrelevant | 0 | 0 | no_text gate: only 203 chars of text extracted (&lt; 400) |
| popPK | Liu_2013 | irrelevant | 0 | 0 | The paper reports on the isolation and in-vitro acetylcholinesterase inhibitory activity of compounds from Malpighia emarginata, containing no pharmacokinetic data. |
| popPK | Motohashi_2004 | irrelevant | 0 | 0 | The paper reports in-vitro biological activities (cytotoxicity, antibacterial) of Malpighia emarginata extracts, not pharmacokinetic parameters. |
| popPK | Petry_2024 | irrelevant | 0 | 0 | no_text gate: only 110 chars of text extracted (&lt; 400) |
| popPK | Silva-Néto_2021 | irrelevant | 0 | 0 | The study is a clinical survey on food triggers for migraine and does not report any pharmacokinetic parameters for malpighia_emarginata_extract. |
| popPK | Silva_2026 | irrelevant | 0 | 0 | The study focuses on in vitro antioxidant/antidiabetic properties and in vivo glycemic effects (AUC of glucose/starch), but does not report pharmacokinetic parameters (CL, V, ka, t1/2) for the extract itself. |
| popPK | da_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on the extraction and biological activity (antioxidant/antimicrobial) of fruit wastes, containing no pharmacokinetic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmalpighia_emarginata_extract%5D&amp;body=Drug%3A%20malpighia_emarginata_extract%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_malpighia_emarginata_extract%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
