<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Typhonium giganteum whole&quot;}]"></div>

# Typhonium giganteum whole

- **generic name:** Typhonium giganteum whole
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14369](https://go.drugbank.com/drugs/DB14369) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Choo_2001_2_cytotoxic_activity](drugs/drug_typhonium_giganteum_whole/pd_Choo_2001_2_cytotoxic_activity.md) | cytotoxic activity ← Typhonium flagelliforme extract · inhibition effect | — | Choo CY et al., Cytotoxic activity of Typhonium flagell…, Phytotherapy research : PTR (2001) | [10.1002/ptr.717](https://doi.org/10.1002/ptr.717) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 06:06 | 3:31 | 0/0/0 | 1/0/0 | 0/0/0 | 122,037/3,526 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lü_2013.pdf` | Lü JW et al., [Inhibitory effect of Typhonium gigante…, Zhonghua zheng xing wai ke… (2013) | pd | 4 |  | [24409780](https://www.ncbi.nlm.nih.gov/pubmed/24409780) | metadata signals extractable PD data (IC50) |
| `Putra_2020.pdf` | Putra A et al., Typhonium flagelliforme extract induce…, Journal of cancer research… (2020) | pd | 4 | [10.4103/jcrt.JCRT_85_20](https://doi.org/10.4103/jcrt.JCRT_85_20) | [33342788](https://www.ncbi.nlm.nih.gov/pubmed/33342788) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 06:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Babu_2024 | irrelevant | 0 | 0 | The study investigates the in-vitro antiparasitic activity and chemical isolation of compounds from Typhonium trilobatum, not the pharmacokinetics of Typhonium giganteum. |
| popPK | Choo_2001 | irrelevant | 0 | 0 | The paper studies a different plant species (Typhonium flagelliforme) using in-vitro cytotoxicity and chemical identification methods, not pharmacokinetics for Typhonium giganteum. |
| popPK | Choo_2001_2 | irrelevant | 0 | 0 | The study focuses on cytotoxic activity (IC50) of extracts, not pharmacokinetic parameters, and involves a different species (Typhonium flagelliforme) than the target drug (Typhonium giganteum). |
| popPK | Hsu_2011 | irrelevant | 0 | 0 | The study is an in vitro cell culture assay investigating anticancer mechanisms, not a pharmacokinetic study, and uses a different plant species (Typhonium blumei). |
| popPK | Jin_2017 | irrelevant | 0 | 0 | The study investigates neuroprotective activity and apoptosis signaling in PC12 cells (in vitro) and does not report pharmacokinetic parameters. |
| popPK | Korinek_2017 | irrelevant | 0 | 0 | The paper reports in-vitro cytotoxic, anti-inflammatory, and anti-allergic activities of isolated fatty acids from Typhonium blumei, not pharmacokinetic disposition parameters for typhonium_giganteum_whole. |
| popPK | Lai_2008 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of Typhonium flagelliforme (a different species than the target Typhonium giganteum) for antiproliferative effects, containing no pharmacokinetic data. |
| popPK | Luo_2007 | irrelevant | 0 | 0 | The paper focuses on the in vitro antiviral and antiproliferative properties of a lectin from *Typhonium divaricatum*, not the pharmacokinetics of *Typhonium giganteum* whole, and contains no PK parameters. |
| popPK | Lü_2013 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and apoptosis assay, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Majid_2014 | irrelevant | 0 | 0 | The paper is an in-vitro cytotoxicity study reporting IC50 values and apoptotic mechanisms, containing no pharmacokinetic parameters. |
| popPK | Mohan_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic study on Typhonium flagelliforme (a different species) and does not report pharmacokinetic parameters for typhonium_giganteum_whole. |
| popPK | Mohan_2010_2 | irrelevant | 0 | 0 | The study investigates the antiproliferative and apoptogenic effects of Typhonium flagelliforme on leukemia cells, not the pharmacokinetics of typhonium_giganteum_whole. |
| popPK | Putra_2020 | irrelevant | 0 | 0 | no_text gate: only 100 chars of text extracted (&lt; 400) |
| popPK | Sembiring_2025 | irrelevant | 0 | 0 | The paper focuses on the physicochemical quality of dried rat taro simplicia, not on pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btyphonium_giganteum_whole%5D&amp;body=Drug%3A%20typhonium_giganteum_whole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_typhonium_giganteum_whole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
