<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;1,3-diphenylurea&quot;}]"></div>

# 1,3-diphenylurea

- **generic name:** 1,3-diphenylurea
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB07496](https://go.drugbank.com/drugs/DB07496) · **PubChem:** [CID 7595](https://pubchem.ncbi.nlm.nih.gov/compound/7595)
- **molar mass:** 212.2472 g/mol (C13H12N2O) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/1%2C3-Diphenylurea">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Biswas_2023_IF](drugs/drug_13_diphenylurea/pd_Biswas_2023_IF.md) | transmembrane chloride transport activity (fractional emission intensity in HPTS assay) ← receptor 1 (N,N′-dimethyl-N,N′-diphenylurea-based bis-diarylurea) · direct sigmoid Emax (Hill) effect | — | Biswas R et al., Conformationally Flexible Cleft Recepto…, ACS omega (2023) | [10.1021/acsomega.3c01146](https://doi.org/10.1021/acsomega.3c01146) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 12:41 | 3:51 | 0/0/0 | 1/0/0 | 0/0/0 | 175,634/8,663 | einfracz / qwen4.0-35b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 67 matched, 44 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adams_1980 | irrelevant | 0 | 0 | This is a toxicity study of imidocarb dipropionate in cattle with no pharmacokinetic parameters reported; 13_diphenylurea is not the subject drug. |
| popPK | Biswas_2023 | irrelevant | 0 | 0 | This is a supramolecular chemistry paper about a synthetic bis-diarylurea anion receptor for chloride transport across lipid bilayers; it has nothing to do with pharmacokinetics or disposition parameters of 13_diphenylurea as a drug. |
| popPK | Chiba_2007 | irrelevant | 2 | 1 | 13_diphenylurea is not the subject drug; it is merely a structural fragment (diphenylurea portion) of the synthesized benzoic acid derivatives, and no PK parameters are reported for 13_diphenylurea itself. |
| popPK | Eissa_2017 | irrelevant | 1 | 0 | The paper is a medicinal chemistry/SAR study of diphenylurea antibacterial derivatives; no quantitative pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for 13_diphenylurea or any subject drug. |
| popPK | Elsebaie_2024 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on synthesis and anticancer activity of 1,3-diphenylurea derivatives; no pharmacokinetic or disposition parameters are reported. |
| popPK | Frerichs_1977 | irrelevant | 0 | 0 | This paper studies imidocarb dipropionate's effect on spermatogenesis in stallions, not 13_diphenylurea pharmacokinetics; no PK parameters are reported. |
| popPK | Guo_2025 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthetic study of novel N,N'-diphenylurea derivatives for anticancer activity; no pharmacokinetic or disposition parameters are reported for 13_diphenylurea or any compound. |
| popPK | Hansen_2006 | irrelevant | 0 | 0 | This is an electrophysiology/ion-channel study of NS1643 (a diphenylurea compound) on HERG potassium channels, not a pharmacokinetic study; no disposition parameters are reported. |
| popPK | Hou_2023 | irrelevant | 0 | 0 | This is a medicinal chemistry paper reporting synthesis and in vitro IDO1 enzyme inhibition (IC50) of novel diphenylurea-triazole derivatives; no pharmacokinetic or disposition parameters are reported for any compound. |
| popPK | Huang_2005 | irrelevant | 0 | 0 | This paper is about beta-secretase inhibitor discovery via docking; diphenylurea is mentioned only as a chemical scaffold class, not as a drug with pharmacokinetic parameters. |
| popPK | Keunecke_2020 | irrelevant | 0 | 0 | The paper is about regorafenib and its metabolites M-2 and M-5; 13_diphenylurea is not the subject drug and is not mentioned anywhere in the evidence. |
| popPK | Kumondai_2024 | irrelevant | 0 | 0 | The study is about lenvatinib pharmacokinetics and CYP3A biomarkers; 13_diphenylurea is not mentioned or studied in this paper. |
| popPK | Mao_2025 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthetic study of novel sorafenib derivatives with antitumor activity; no pharmacokinetic parameters for 13_diphenylurea are reported. |
| popPK | Milnes_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetics of imidocarb dipropionate, not 13_diphenylurea; no quantitative PK parameters for 13_diphenylurea are present. |
| popPK | Mohammadian_2023 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthetic study evaluating antiproliferative and antiangiogenic activity of novel compounds; no pharmacokinetic parameters are reported for 13_diphenylurea or any drug. |
| popPK | Muro_2009 | irrelevant | 1 | 0 | The paper is about VLA-4 antagonists; diphenylurea is only mentioned as a problematic structural moiety, not as a drug studied for its own pharmacokinetics. |
| popPK | Nisler_2021 | irrelevant | 0 | 0 | This paper is about diphenylurea-derived cytokinin oxidase inhibitors for plant agriculture, not a pharmacokinetic study of 13_diphenylurea in any organism. |
| popPK | Nisler_2022 | irrelevant | 0 | 0 | This is a plant biochemistry paper on cytokinin oxidase/dehydrogenase inhibitors based on diphenylurea scaffolds; no pharmacokinetic study or disposition parameters for any drug. |
| popPK | Nisler_2024 | irrelevant | 0 | 0 | This paper is about cytokinin oxidase/dehydrogenase inhibitors in plants and contains no pharmacokinetic study or disposition parameters for 13_diphenylurea. |
| popPK | Pillaiyar_2020 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on P2Y2/GPR17 antagonists with no pharmacokinetic disposition parameters reported for 13_diphenylurea or any drug. |
| popPK | Rubbab_2024 | irrelevant | 0 | 0 | This is a synthesis and in vitro tyrosinase inhibition study of novel 1,3-diphenylurea derivatives, not a pharmacokinetic study reporting disposition parameters for 13-diphenylurea itself. |
| popPK | Ríos_2014 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on antiprotozoal activity and DNA binding of bisguanidine derivatives; no pharmacokinetic or disposition parameters are reported for 13-diphenylurea or any compound. |
| popPK | Strøbaek_1996 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of Ca2+-activated K+ channels modulated by NS 1608 (a substituted diphenylurea), not a pharmacokinetic study; no disposition parameters are reported. |
| popPK | Tavares_2023 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on antimalarial HDAC inhibitors based on a 1,3-diphenylureido scaffold; no pharmacokinetic or disposition parameters are reported for any drug. |
| popPK | Thomas_1986 | irrelevant | 0 | 0 | This is a plant biology paper about thidiazuron's cytokinin activity in plant tissue cultures, not a pharmacokinetic study of 13-diphenylurea in any animal or human. |
| popPK | Wu_2008 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of NS1643 (a diphenylurea compound) on ion channels in cell lines, with no pharmacokinetic or disposition parameters reported. |
| popPK | Wu_2020 | irrelevant | 0 | 0 | The paper studies TPPU and TCPU (sEH inhibitors), not 13_diphenylurea; 13_diphenylurea is not mentioned or studied here. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | This paper is about generative drug design (TamGen) targeting Tuberculosis ClpP protease and has nothing to do with 13_diphenylurea pharmacokinetics. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | This is a plant metabolomics/residue study identifying transformation products of forchlorfenuron in kiwifruit; 1,3-diphenylurea is merely one identified TP with no pharmacokinetic parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B13_diphenylurea%5D&amp;body=Drug%3A%2013_diphenylurea%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_13_diphenylurea%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
