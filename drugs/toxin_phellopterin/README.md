<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Phellopterin&quot;}]"></div>

# Phellopterin

- **generic name:** Phellopterin
- **T3DB:** [T3D0846](http://www.t3db.ca/toxins/T3D0846) · **PubChem:** [CID 98608](https://pubchem.ncbi.nlm.nih.gov/compound/98608)

## About

A naturally occurring furanocoumarin found in roots of Angelica dahurica and in Seseli elatum. Furocoumarins, are phototoxic and photocarcinogenic. They intercalate DNA and photochemically induce mutations. …

- **Category:** Plant Toxin, Food Toxin, Natural Toxin
- **Mechanism of toxicity:** The mechanism of action many furocoumarins is based on their ability to form photoadducts with DNA and other cellular components such as RNA, proteins, and several proteins found in the membrane such as phospholipases A2 and C, Ca-dependent and cAMPdependent protein-kinase and epidermal growth factor. Furocoumarins intercalate between base pairs of DNA and after ultraviolet-A irradiation, giving cycloadducts. …
- **Health effects:** The furocoumarin 8-methoxypsoralen is carcinogenic to humans, and possibly 5-methoxypsoralen as well. There is some evidence from mouse studies that other furocoumarins are carcinogenic when combined with exposure to UVA radiation. …
- **Carcinogenicity:** Not listed by IARC. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0846">T3DB T3D0846</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2543-94-4</small></p>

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
| 2026-12-06 00:40 | 3:03 | 0/0/0 | 0/0/0 | 0/0/0 | 95,758/4,578 | ollama / glm-5.3-flash | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 4  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cheng_2024.pdf` | Cheng Z et al., Mechanism-Based Inactivation of CYP2D6…, Journal of agricultural and… (2024) | popPK | 9 | [10.1021/acs.jafc.3c07356](https://doi.org/10.1021/acs.jafc.3c07356) | [38214270](https://pubmed.ncbi.nlm.nih.gov/38214270) | Reports kinetic parameters (Km/Kinact for CYP2D6 inactivation, rat metoprolol PK changes) for phellopterin, though some values may be in figures/tables not shown. |
| `Zhang_2019.pdf` | Zhang YB et al., Tissue distribution study of Angelica d…, Journal of pharmaceutical a… (2019) | popPK | 8 | [10.1016/j.jpba.2019.05.046](https://doi.org/10.1016/j.jpba.2019.05.046) | [31153136](https://pubmed.ncbi.nlm.nih.gov/31153136) | Rat tissue distribution study includes phellopterin among the coumarins measured after oral dosing, but the numeric concentrations/tissue distribution values are not shown in the abstract excerpt provided. |
| `Zhao_2016.pdf` | Zhao AH et al., Simultaneous determination and pharmaco…, Phytomedicine : internation… (2016) | popPK | 8 | [10.1016/j.phymed.2016.06.015](https://doi.org/10.1016/j.phymed.2016.06.015) | [27444348](https://pubmed.ncbi.nlm.nih.gov/27444348) | Phellopterin is one of 16 coumarins with PK parameters measured in rat plasma, but numeric values (Cmax, t1/2, AUC) appear only in tables/figures not included in the evidence. |
| `Shan_2026.pdf` | Shan G et al., Optimization of Vinegar Processing for…, Biomedical chromatography :… (2026) | popPK | 7 | [10.1002/bmc.70636](https://doi.org/10.1002/bmc.70636) | [42855447](https://pubmed.ncbi.nlm.nih.gov/42855447) | Phellopterin is one of the quantified PK components of the formula, and the study reports in vivo pharmacokinetic changes (distribution, retention time) after processing, but no numeric parameter values for phellopterin appear in the provided evidence — they likely live in tables or figures not included. |

<sub>queue written 2026-12-06 00:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Azietaku_2017 | irrelevant | 0 | 0 | This is a phytochemistry/pharmacology review; phellopterin appears only as a constituent, with no kinetic parameters reported and pharmacokinetics explicitly noted as a research gap. |
| popPK | Bartnik_2024 | relevant | 5 | 4 | Review of methoxyfuranocoumarins with a section on phellopterin pharmacokinetics in rats, but most numeric values come from cited primary studies and only the Tmax (1.7 h) for phellopterin appears directly in the text. |
| PGx | Cheng_2024 | not_relevant | 0 | 0 | Reports mechanism-based CYP2D6 inhibition and a drug-drug interaction on metoprolol PK, but no gene variant/genotype/phenotype effect on PK/PD is described. |
| popPK | Shan_2026 | relevant | 7 | 2 | Phellopterin is one of the quantified PK components of the formula, and the study reports in vivo pharmacokinetic changes (distribution, retention time) after processing, but no numeric parameter values for phellopterin appear in the provided evidence — they likely live in tables or figures not included. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | This is a pharmacodynamic efficacy/mechanism study of phellopterin in osteoarthritis with no kinetic parameters (half-life, clearance, etc.) reported. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | No toxicokinetic parameters (half-life, AUC, clearance, rate constants, etc.) for phellopterin are reported anywhere in the evidence. The paper is a metabolomics/pharmacodynamics study on rat hepatocellular carcinoma using liquidambaris fructus extract. Phellopterin appears only as one of several identified prototype "blood absorbed" constituents (Table 1 lists its RT ~7.104 min, m/z 301.1063 [M+H]+), which is an analytical identification in rat plasma, not a kinetic parameter such as concentration vs. time, Cmax, AUC, t1/2, or clearance. No phellopterin-specific pharmacokinetic modeling, concentrations quantified over time, or disposition data are provided. The mass spectral identification data (RT, m/z, mass error) do not constitute toxicokinetic measurements. |
| popPK | Zhao_2016 | relevant | 8 | 3 | Phellopterin is one of 16 coumarins with PK parameters measured in rat plasma, but numeric values (Cmax, t1/2, AUC) appear only in tables/figures not included in the evidence. |
| popPK | Zou_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphellopterin%5D&amp;body=Drug%3A%20phellopterin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phellopterin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
