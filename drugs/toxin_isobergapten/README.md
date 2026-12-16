<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Isobergapten&quot;}]"></div>

# Isobergapten

- **generic name:** Isobergapten
- **T3DB:** [T3D0816](http://www.t3db.ca/toxins/T3D0816) · **PubChem:** [CID 68082](https://pubchem.ncbi.nlm.nih.gov/compound/68082)

## About

Isobergapten is a furocoumarin. Furocoumarins, are phototoxic and photocarcinogenic. They intercalate DNA and photochemically induce mutations. …

- **Category:** Plant Toxin, Food Toxin, Natural Toxin
- **Mechanism of toxicity:** Inhibits insect cytochrome P450. The mechanism of action many furocoumarins is based on their ability to form photoadducts with DNA and other cellular components such as RNA, proteins, and several proteins found in the membrane such as phospholipases A2 and C, Ca-dependent and cAMPdependent protein-kinase and epidermal growth factor. …
- **Health effects:** The furocoumarin 8-methoxypsoralen is carcinogenic to humans, and possibly 5-methoxypsoralen as well. There is some evidence from mouse studies that other furocoumarins are carcinogenic when combined with exposure to UVA radiation. …
- **Carcinogenicity:** Not listed by IARC. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0816">T3DB T3D0816</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 482-48-4</small></p>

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
| 2026-12-07 18:01 | 10:34 | 0/0/0 | 0/0/0 | 0/0/0 | 139,331/4,598 | einfracz / qwen3.8-27b | 9 | 0/9 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 34 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Qiu_2022.pdf` | Qiu J et al., Pharmacokinetic and excretion study of…, Analytical biochemistry (2022) | popPK | 9 | [10.1016/j.ab.2021.114407](https://doi.org/10.1016/j.ab.2021.114407) | [34637784](https://pubmed.ncbi.nlm.nih.gov/34637784) | The paper reports pharmacokinetic studies of isobergapten (listed as 'bergapten') in rats, but the specific numeric kinetic parameters are not present in the provided text, likely residing in figures or tables not included. |

<sub>queue written 2026-12-07 18:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adakudugu_2020 | irrelevant | 0 | 0 | The paper reports the anti-inflammatory efficacy of bergapten in a rat colitis model, not the toxicokinetics of isobergapten. |
| popPK | Azietaku_2017 | irrelevant | 0 | 0 | The paper is a review of Notopterygium incisum and its constituents, with no mention of isobergapten or any quantitative toxicokinetic parameters for the target substance. |
| popPK | Bai_2025 | irrelevant | 0 | 0 | The study analyzes bergapten and other compounds, but does not include isobergapten as a subject of kinetic parameter measurement. |
| popPK | Chen_2015 | irrelevant | 2 | 0 | The paper does not list isobergapten in its abstract or methods, focusing instead on other furanocoumarins like imperatorin and bergapten, and no numeric values for isobergapten are present. |
| popPK | Chen_2018 | irrelevant | 1 | 0 | The paper reports pharmacokinetic parameters for bergapten and other coumarins in a traditional Chinese medicine extract, not for isobergapten, which is not mentioned in the text. |
| popPK | Deng_2025 | irrelevant | 0 | 0 | The paper studies bergapten and other compounds from Citri Sarcodactylis Fructus, not isobergapten, which does not appear in the list of tracked components. |
| popPK | Ho_2000 | irrelevant | 0 | 0 | The paper measures concentrations of bergapten in grapefruit juice, not toxicokinetic parameters in biological subjects. |
| popPK | Li_2014 | irrelevant | 0 | 0 | The paper studies isopimpinellin (and osthole/bergapten), not isobergapten, and contains no kinetic data for the target substance. |
| popPK | Liang_2021 | irrelevant | 1 | 0 | The paper is a review focusing on bergapten (5-methoxypsoralen) rather than isobergapten, and the provided evidence contains no quantitative kinetic values. |
| popPK | Ma_2012 | irrelevant | 0 | 0 | The paper studies bergapten, not isobergapten, and no kinetic parameters for isobergapten are reported. |
| popPK | Malhotra_2001 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the drug felodipine, while isobergapten is only studied as a CYP3A4 inhibitor component of the juice, not as the subject of kinetic modeling. |
| popPK | Meng_2016 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of oleracone, using bergapten only as an internal standard, not isobergapten. |
| popPK | Qiu_2022 | relevant | 9 | 0 | The paper reports pharmacokinetic studies of isobergapten (listed as 'bergapten') in rats, but the specific numeric kinetic parameters are not present in the provided text, likely residing in figures or tables not included. |
| popPK | Qu_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a traditional Chinese herbal decoction (Sijunzi), using bergapten solely as an internal standard for quantification, not as the subject substance for kinetic parameter extraction. |
| popPK | Quetglas-Llabrés_2022 | irrelevant | 2 | 4 | The paper is a pharmacological review that summarizes bioavailability, excretion, and half-life data for bergapten (5-methoxypsoralen), which is a different isomer from the subject substance isobergapten. |
| popPK | Ren_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for Bergapten, not Isobergapten (a distinct chemical structure), and isobergapten is not mentioned in the provided evidence. |
| popPK | Rodrigues_2026 | irrelevant | 3 | 2 | This is a review article for bergapten (a different substance); while it mentions pharmacokinetic values (Tmax, bioavailability) for rats, it does not report original quantitative toxicokinetic parameters for the target substance isobergapten. |
| popPK | Takiyama_2021 | relevant | 4 | 6 | The paper reports PK parameters (Cmax) for bergapten (likely the intended target) in rats, but the substance is a minor co-exposure within a complex traditional medicine mixture rather than the sole subject, and specific half-life values are likely in the missing Table 4. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | The paper is a critical review of the plant Peucedanum decursivum and explicitly states that pharmacokinetic studies are needed for the future, reporting no quantitative toxicokinetic parameters for isobergapten. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of tofacitinib in the presence of isobergapten as a co-exposure/inhibitor, not the toxicokinetic parameters of isobergapten itself. |
| popPK | Xu_2023 | irrelevant | 0 | 0 | The paper investigates bergapten as an inhibitor of macitentan's metabolism and reports pharmacokinetic parameters only for macitentan and its metabolites, not for bergapten/isobergapten itself. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is a review of Cnidii Fructus focusing on osteoporosis and general phytochemicals, with no specific kinetic data reported for isobergapten. |
| popPK | Yang_2017 | irrelevant | 1 | 0 | The paper investigates a list of 16 coumarins from Angelicae Pubescentis Radix, but isobergapten is not among the listed analytes or subjects of the kinetic study. |
| popPK | Yang_2018 | irrelevant | 0 | 0 | The paper reports pharmacological effects (anti-inflammatory) of bergapten in zebrafish, not quantitative toxicokinetic parameters, and the subject is bergapten, not isobergapten. |
| popPK | Yang_2018_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for bergapten (Compound 3) and other coumarins, but isobergapten is not listed among the studied compounds. |
| popPK | Ying_2018 | irrelevant | 0 | 0 | The study investigates olerciamide A, using bergapten (not isobergapten) only as an internal standard. |
| popPK | Yu_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for bergapten, not isobergapten. |
| popPK | Zeng_2015 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of arctigenin, not isobergapten. |
| popPK | Zhao_2013 | irrelevant | 0 | 0 | The target substance isobergapten is not listed among the eight coumarins (coumarin, isopsoralen, psoralen, xanthotoxin, bergapten, osthole, imperatorin, oxypeucedanin) studied in this paper. |
| popPK | Zhao_2016 | irrelevant | 0 | 0 | The study lists 16 coumarins including isoiimperforin and bergapten, but isobergapten is not among the 16 compounds analyzed or reported. |
| popPK | de_1986 | irrelevant | 2 | 0 | The paper provides specific quantitative pharmacokinetic parameters only for methoxsalen; isobergapten and bergapten are mentioned qualitatively as having "similar" characteristics but no numeric values are reported for them. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bisobergapten%5D&amp;body=Drug%3A%20isobergapten%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_isobergapten%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
