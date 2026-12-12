<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Benzquinamide&quot;}]"></div>

# Benzquinamide

- **generic name:** Benzquinamide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00767](https://go.drugbank.com/drugs/DB00767) · **PubChem:** [CID 2342](https://pubchem.ncbi.nlm.nih.gov/compound/2342)
- **molar mass:** 404.4999 g/mol (C22H32N2O5) — DrugBank
- **groups:** approved, withdrawn

## About

**Description.** Benzquinamide is a discontinued antiemetic compound with antihistaminic, mild anticholinergic, and sedative properties. The mechanism of action is not known, but presumably benzquinamide works via antagonism of muscarinic acetycholine receptors and histamine H1 receptors.

**Indication.** Used to prevent and treat nausea and vomiting associated with anesthesia and surgery, administered intramuscularly or intravenously.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00767">DrugBank DB00767</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=benzquinamide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CHRM1 (target), CHRM2 (target), CHRM3 (target), CHRM4 (target), CHRM5 (target), HRH1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 19:09 | 1:42 | 0/0/0 | 0/0/0 | 0/0/0 | 109,626/4,451 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 28 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hobbs_1978.pdf` | Hobbs DC et al., Pharmacokinetics of benzquinamide in man, Journal of pharmacokinetics… (1978) | popPK | 8 | [10.1007/BF01062104](https://doi.org/10.1007/BF01062104) | [581593](https://pubmed.ncbi.nlm.nih.gov/581593) | The abstract reports key pharmacokinetic metrics like half-life and bioavailability for benzquinamide in humans, but specific clearance (CL) and volume (V) values are not explicitly listed in the provided evidence. |

<sub>queue written 2026-12-11 19:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | BISHOP_1963 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| popPK | Betteridge_1990 | irrelevant | 0 | 0 | The drug studied is BZQ/BZG (NSC 224070, a diaziridinylbenzoquinone), not benzquinamide. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological evaluation of iridium(III) complexes, not the pharmacokinetics of benzquinamide. |
| popPK | Chen_2023_2 | irrelevant | 0 | 0 | The paper describes the anti-cancer mechanism of Iridium(III) complexes on cell lines and contains no pharmacokinetic data for benzquinamide. |
| popPK | Chen_2023_3 | irrelevant | 0 | 0 | The paper studies the anticancer mechanism of iridium complexes in cells and zebrafish, and contains no pharmacokinetic data for benzquinamide. |
| popPK | Du_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and biological evaluation of iridium(III) complexes (metal-based antitumor agents), not the pharmacokinetics of benzquinamide. |
| popPK | Gupta_2025 | irrelevant | 0 | 0 | The paper is a computational drug repurposing study for psychiatric disorders and contains no pharmacokinetic data for benzquinamide. |
| popPK | Hobbs_1978 | relevant | 8 | 3 | The abstract reports key pharmacokinetic metrics like half-life and bioavailability for benzquinamide in humans, but specific clearance (CL) and volume (V) values are not explicitly listed in the provided evidence. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The paper studies iridium(III) complexes as antitumor agents and does not report pharmacokinetic parameters for benzquinamide. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The paper studies iridium(III) complexes and their cytotoxicity in cell lines, containing no information about the drug benzquinamide or its pharmacokinetics. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper studies iridium(III) complexes (PPY) in breast cancer, not the drug benzquinamide. |
| popPK | Moertel_1975 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of benzquinamide as an antiemetic and does not report any pharmacokinetic parameters. |
| popPK | Nie_2026 | irrelevant | 0 | 0 | The study investigates the antitumor activity of iridium(III) complexes, not the pharmacokinetics of benzquinamide. |
| popPK | Nietsch_1983 | irrelevant | 0 | 0 | The study focuses solely on the dose-response relationship for the antiemetic efficacy of benzquinamide, with no mention of pharmacokinetic parameters like clearance, volume of distribution, or half-life. |
| popPK | Sheng_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and anticancer activity of iridium(III) complexes and does not mention benzquinamide. |
| popPK | Tang_2025 | irrelevant | 0 | 0 | The paper studies iridium(III) complexes for cancer treatment, not the pharmacokinetics of benzquinamide. |
| popPK | Weibel_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of antiemetic drugs for postoperative nausea and vomiting and does not involve benzquinamide or report any pharmacokinetic parameters. |
| popPK | Xie_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and anticancer efficacy of iridium complexes in vitro and does not involve the drug benzquinamide. |
| popPK | Xie_2022_2 | irrelevant | 0 | 0 | The paper studies the anticancer mechanism of iridium(III) complexes and contains no pharmacokinetic data for benzquinamide. |
| popPK | Yuan_2023 | irrelevant | 0 | 0 | The study focuses on the synthesis and anti-tumor efficacy of iridium(III) complexes, not the pharmacokinetics of benzquinamide. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study investigates the photoinduced anticancer activity of iridium(III) complexes, not the pharmacokinetics of benzquinamide. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper studies iridium(III) complexes, not benzquinamide, and reports in vitro cytotoxicity data only. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper focuses on iridium(III) complexes and their anticancer mechanisms, not benzquinamide pharmacokinetics. |
| popPK | Zhang_2021_2 | irrelevant | 0 | 0 | The paper describes the anticancer effects of an iridium complex containing benzoquinoline, not the pharmacokinetics of benzquinamide. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper investigates iridium(III) complexes and their anticancer properties, containing no pharmacokinetic data for benzquinamide. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study focuses on the synthesis and anticancer activity of iridium(III) complexes, not the pharmacokinetics of benzquinamide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbenzquinamide%5D&amp;body=Drug%3A%20benzquinamide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_benzquinamide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
