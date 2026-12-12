<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Azadirachta indica leaf&quot;}]"></div>

# Azadirachta indica leaf

- **generic name:** Azadirachta indica leaf
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14352](https://go.drugbank.com/drugs/DB14352) · **PubChem:** none
- **groups:** approved

## About

**Description.** Azadirachta indica leaf is a plant/plant extract used in some OTC (over-the-counter) products. It is not an approved drug.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14352">DrugBank DB14352</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 15:35 | 6:22 | 0/0/0 | 0/0/0 | 0/0/0 | 130,382/5,856 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 40 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Baira_2018.pdf` | Baira SM et al., First report on the pharmacokinetic pro…, Journal of chromatography.… (2018) | popPK | 8 | [10.1016/j.jchromb.2018.06.002](https://doi.org/10.1016/j.jchromb.2018.06.002) | [29908468](https://pubmed.ncbi.nlm.nih.gov/29908468) | The paper reports PK studies for nimbolide, a specific bioactive compound isolated from Azadirachta indica leaf, in rats, but the quantitative parameter values (CL, V, etc.) are not explicitly listed in the provided text. |

<sub>queue written 2026-12-11 15:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdollahi_2025 | irrelevant | 0 | 0 | This is an in-silico molecular docking and dynamics study, not a pharmacokinetic study reporting quantitative disposition parameters for Azadirachta indica leaf. |
| popPK | Adegbola_2021 | irrelevant | 0 | 0 | The study is an in-silico molecular docking and ADMET prediction analysis, not an in-vivo or in-vitro pharmacokinetic study providing quantitative disposition parameters. |
| popPK | Adepiti_2014 | irrelevant | 0 | 0 | The paper reports in vivo antimalarial efficacy (ED50/ED90) in mice but does not report pharmacokinetic parameters (CL, V, t1/2, etc.) for azadirachta_indica_leaf. |
| popPK | Adepiti_2016 | irrelevant | 0 | 0 | The paper is an in vivo antimalarial efficacy study in mice, not a pharmacokinetic study, and does not report any PK parameters for Azadirachta indica. |
| popPK | Adepiti_2020 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of amodiaquine in the presence of a herbal decoction containing Azadirachta indica, not the pharmacokinetics of Azadirachta indica itself. |
| popPK | Alaribe_2021 | irrelevant | 0 | 0 | The study evaluates antimalarial efficacy in mice and does not report any pharmacokinetic parameters for Azadirachta indica. |
| popPK | Baira_2018 | relevant | 8 | 3 | The paper reports PK studies for nimbolide, a specific bioactive compound isolated from Azadirachta indica leaf, in rats, but the quantitative parameter values (CL, V, etc.) are not explicitly listed in the provided text. |
| popPK | Chaudhari_2019 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of glipizide (the subject drug) to assess interaction with Azadirachta indica leaf, which is the interfering agent rather than the PK subject. |
| popPK | Chinnathambi_2025 | irrelevant | 0 | 0 | The paper is a review discussing the mechanism of a natural molecule from Azadirachta indica in preventing Tau aggregation, with no pharmacokinetic data. |
| popPK | Dhull_2025 | irrelevant | 0 | 0 | The study is an in-vitro analysis of endodontic irrigant efficacy (smear layer removal) and reports no pharmacokinetic parameters or quantitative disposition data. |
| popPK | Dutta_2014 | irrelevant | 0 | 0 | The study evaluates the anti-microbial efficacy of Azadirachta indica as an endodontic irrigant, not its pharmacokinetics or disposition parameters. |
| popPK | Faloye_2023 | irrelevant | 0 | 0 | The paper focuses on antimalarial activity and chemical identification of Azadirachta indica fruit (not leaf) and contains no pharmacokinetic parameter values. |
| popPK | Gathirwa_2011 | irrelevant | 0 | 0 | The study evaluates in vitro and in vivo anti-malarial efficacy and cytotoxicity, reporting IC50 and suppression percentages, but contains no pharmacokinetic parameters (CL, V, etc.) for Azadirachta indica leaf. |
| popPK | Koul_2014 | irrelevant | 0 | 0 | The study is a hepatotoxicity assessment using 99mTc-mebrofenin (a liver function tracer) to measure liver clearance, not a pharmacokinetic study of Azadirachta indica leaf itself. |
| popPK | Mbaya_2014 | irrelevant | 0 | 0 | The paper is a review focusing on antiparasitic activities (in-vitro/in-vivo efficacy) rather than pharmacokinetic disposition parameters. |
| popPK | Nwafor_2003 | irrelevant | 1 | 0 | The study investigates the pharmacokinetics of chloroquine sulphate, with Azadirachta indica serving only as an interacting agent, and no specific PK parameter values are provided for Azadirachta indica itself. |
| popPK | Omoja_2011 | irrelevant | 0 | 0 | The study is a pharmacodynamic/toxicity trial in rats assessing parasite clearance and survival, containing no pharmacokinetic parameters (CL, V, t1/2, ka) for Azadirachta indica. |
| popPK | Pathak_2022 | irrelevant | 0 | 0 | The paper is a computational vetinformatics study (molecular docking and simulation) of neem phytochemicals against PRRSV targets, containing no in-vivo pharmacokinetic data or quantitative disposition parameters for azadirachta_indica_leaf. |
| popPK | Qin_2026 | irrelevant | 0 | 0 | The study focuses on the mechanistic anti-atherosclerotic effects of Nimbolide (a component of Azadirachta indica) and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Rahman_2026 | irrelevant | 0 | 0 | This is an in-silico molecular docking study that mentions pharmacokinetics in the context of drug-likeness screening but does not report quantitative in-vivo pharmacokinetic parameters for azadirachta indica leaf extract. |
| popPK | Rotti_2023 | irrelevant | 0 | 0 | The study is a materials science investigation on the synthesis and characterization of magnesium oxide nanoparticles using Azadirachta indica as a surfactant, not a pharmacokinetic study. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review on herbal nanotechnology for UTIs and does not contain pharmacokinetic parameters for azadirachta_indica_leaf. |
| popPK | Samson_2026 | irrelevant | 0 | 0 | The paper is a computational in silico study (molecular docking and MD simulations) and does not report empirical quantitative pharmacokinetic parameters (CL, V, t1/2) from animal or human data. |
| popPK | Sarangi_2026 | irrelevant | 0 | 0 | This is a review article on the anticancer mechanisms of nimbolide (a component of Azadirachta indica) and does not contain original quantitative pharmacokinetic parameter values. |
| popPK | Shireen_2024 | irrelevant | 0 | 0 | The paper describes the synthesis of silver nanoparticles using Azadirachta indica leaf extract and their antifungal activity, containing no pharmacokinetic data. |
| popPK | Shuvo_2024 | irrelevant | 0 | 0 | The paper is an in-silico and in-vitro antibacterial study with no pharmacokinetic parameters. |
| popPK | Shuvo_2026 | irrelevant | 0 | 0 | The study focuses on in vitro antimicrobial activity and in silico ADMET/docking for specific phytocompounds, not the in vivo pharmacokinetics of the leaf extract itself. |
| popPK | Singaravelu_2019 | irrelevant | 0 | 0 | The paper investigates the in-vitro antibacterial activity of Azadirachta indica bark extract, not its pharmacokinetics. |
| popPK | Singh_2018 | irrelevant | 0 | 0 | The paper focuses on the therapeutic effects of azadiradione on Huntington's disease pathology in mice, not on the pharmacokinetic parameters (CL, V, etc.) of the drug or its metabolites. |
| popPK | Tahamid_2025 | irrelevant | 0 | 0 | The study is an in silico/computational drug design study targeting a shrimp virus protein, reporting no measured pharmacokinetic parameters (CL, V, t1/2) for Azadirachta indica leaf in any biological system. |
| popPK | Wang_2016 | irrelevant | 1 | 0 | The paper is a review that highlights the lack of systematic pharmacokinetic studies for nimbolide and contains no original quantitative PK parameter values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bazadirachta_indica_leaf%5D&amp;body=Drug%3A%20azadirachta_indica_leaf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_azadirachta_indica_leaf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
