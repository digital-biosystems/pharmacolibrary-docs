<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pegvorhyaluronidase alfa&quot;}]"></div>

# Pegvorhyaluronidase alfa

- **generic name:** Pegvorhyaluronidase alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14912](https://go.drugbank.com/drugs/DB14912) · **PubChem:** none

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
| 2026-12-13 16:48 | 8:48 | 0/0/0 | 0/0/0 | 0/0/0 | 124,105/6,428 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 43 matched, 43 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albiges_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nivolumab, not pegvorhyaluronidase_alfa. |
| popPK | Bass_2018 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of bococizumab, not pegvorhyaluronidase_alfa, which is only a co-administered excipient/enhancer. |
| popPK | Bittner_2012 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of trastuzumab, and while it mentions recombinant human hyaluronidase (rHuPH20) as an excipient, it does not report quantitative PK parameters for pegvorhyaluronidase_alfa. |
| popPK | Burotto_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of atezolizumab, not pegvorhyaluronidase_alfa. |
| popPK | De_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of efgartigimod, not pegvorhyaluronidase_alfa. |
| popPK | Dolton_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of crenezumab, not pegvorhyaluronidase_alfa (rHuPH20 is only a co-administered excipient/enhancer). |
| popPK | Dong_2021 | irrelevant | 0 | 0 | The paper is a meta-analysis of rHuPH20 (pegvorhyaluronidase alfa) as a facilitator for monoclonal antibodies, reporting only trough concentrations and efficacy/safety outcomes, not quantitative PK parameters (CL, V, etc.) for the enzyme itself. |
| popPK | Gao_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cetuximab and the mechanism of rHuPH20 (recombinant human hyaluronidase), not pegvorhyaluronidase_alfa. |
| popPK | González-Montero_2026 | irrelevant | 0 | 0 | The paper discusses atezolizumab and rHuPH20 (a different enzyme) rather than pegvorhyaluronidase_alfa, and is a review without specific PK parameter values for the target drug. |
| popPK | Han_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of cabotegravir, not pegvorhyaluronidase_alfa (which is likely a confusion with rHuPH20, a co-administered enzyme, not the subject drug). |
| popPK | Harb_2010 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ceftriaxone, not pegvorhyaluronidase_alfa, which is not the subject drug. |
| popPK | Heineman_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for docetaxel, not for pegvorhyaluronidase alfa, which is only a co-administered agent. |
| popPK | Hompesch_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin (lispro or RHI) with hyaluronidase, not pegvorhyaluronidase_alfa. |
| popPK | Hompesch_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin lispro and regular human insulin, using hyaluronidase (rHuPH20) as an absorption enhancer, rather than reporting PK parameters for pegvorhyaluronidase_alfa itself. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The study evaluates ALT-BB4 (berahyaluronidase alfa), which is a different drug from pegvorhyaluronidase alfa. |
| popPK | Leone_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the antibody VH3810109 (N6LS), not pegvorhyaluronidase_alfa, which is only mentioned as a co-administered excipient (rHuPH20). |
| popPK | Lonardi_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nivolumab, not pegvorhyaluronidase_alfa. |
| popPK | Mahomed_2020 | irrelevant | 0 | 0 | The paper is a study protocol for anti-HIV monoclonal antibodies (CAP256V2LS, etc.) and does not report pharmacokinetic parameters for pegvorhyaluronidase_alfa. |
| popPK | Mateos_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of daratumumab, not pegvorhyaluronidase_alfa, which is only mentioned as a co-formulated excipient. |
| popPK | Morcos_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tocilizumab, with rHuPH20 (hyaluronidase) acting as a co-administered enhancer, not as the subject drug. |
| popPK | Morosi_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and distribution of paclitaxel, with pegvorhyaluronidase_alfa (PEGPH20) serving only as a pre-treatment agent to modify the tumor microenvironment. |
| popPK | Morrow_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of insulin (lispro and regular) co-administered with hyaluronidase, not the PK of pegvorhyaluronidase_alfa itself. |
| popPK | Morrow_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin analogs (aspart, glulisine, lispro) with hyaluronidase, not pegvorhyaluronidase_alfa. |
| popPK | Nolan_2024 | irrelevant | 0 | 0 | The study models the pharmacokinetics of 10 monoclonal antibodies co-administered with rHuPH20 (pegvorhyaluronidase_alfa), not the pharmacokinetics of pegvorhyaluronidase_alfa itself. |
| popPK | Nolan_2026 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of generic therapeutic antibodies using rHuPH20 (pegvorhyaluronidase_alfa) as a co-administered delivery enhancer, not as the subject drug. |
| popPK | Nolan_2026_2 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of antibody-drug conjugates (sacituzumab govitecan and trastuzumab deruxtecan) with recombinant human hyaluronidase PH20, not pegvorhyaluronidase_alfa. |
| popPK | Printz_2020 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of recombinant human hyaluronidase PH20 (rHuPH20), not pegvorhyaluronidase alfa. |
| popPK | Sakaeda_2024 | irrelevant | 0 | 0 | The paper is a review of the combination product PHESGO (pertuzumab, trastuzumab, and vorhyaluronidase alfa), and the reported PK parameters (CL, V, AUC) are for the monoclonal antibodies pertuzumab and trastuzumab, not for vorhyaluronidase alfa itself. |
| popPK | Shibayama_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of daratumumab, not pegvorhyaluronidase_alfa, which is not the subject drug. |
| popPK | Shpilberg_2013 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of rituximab and trastuzumab, not pegvorhyaluronidase_alfa. |
| popPK | Styles_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cetuximab and trastuzumab in rats, using hyaluronidase (rHuPH20) as an enhancer, not as the subject drug. |
| popPK | Sugarman_2019 | irrelevant | 0 | 0 | The paper is a narrative review of pancreatic cancer treatments and does not report original quantitative pharmacokinetic parameters for pegvorhyaluronidase alfa. |
| PGx | Sugarman_2019 | not_relevant | 0 | 0 | The text is a general introduction to pancreatic cancer pharmacology and mentions pegvorhyaluronidase alfa only as a drug being discussed, without reporting any specific pharmacogenomic effects on its PK or PD parameters. |
| popPK | Thomas_2009 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for morphine, with hyaluronidase acting as an absorption enhancer rather than the subject drug. |
| popPK | Thomas_2009_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of morphine, with hyaluronidase (rHuPH20) acting as a co-administered enhancer, not as the subject drug. |
| popPK | Vaughn_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin (lispro and regular) co-administered with recombinant human hyaluronidase (rHuPH20), not pegvorhyaluronidase_alfa. |
| popPK | Wasserman_2014 | irrelevant | 0 | 0 | The paper is a review/overview of a clinical study using recombinant human hyaluronidase (rHuPH20) as a facilitator for immunoglobulin, not a pharmacokinetic study of pegvorhyaluronidase_alfa. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the HIV antibody N6LS, not pegvorhyaluronidase_alfa. |
| popPK | Xia_2019 | irrelevant | 0 | 0 | The paper is a review on red blood cell membrane-camouflaged nanoparticles for antumor applications and does not report pharmacokinetic parameters for pegvorhyaluronidase_alfa. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of nivolumab, not pegvorhyaluronidase_alfa. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The paper describes a nanomedicine formulation using recombinant human hyaluronidase PH20 (rHuPH20) as a surface modifier, not the pharmacokinetics of the drug pegvorhyaluronidase_alfa. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpegvorhyaluronidase_alfa%5D&amp;body=Drug%3A%20pegvorhyaluronidase_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pegvorhyaluronidase_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
