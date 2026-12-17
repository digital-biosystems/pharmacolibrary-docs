<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human immunoglobulin G&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;HumanImmunoglobulinG_Fokkink2022_base&quot;,&quot;label&quot;:&quot;Fokkink_2022_base&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_human_immunoglobulin_g/HumanImmunoglobulinG_Fokkink2022_base.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;HumanImmunoglobulinG_Fokkink2022_final&quot;,&quot;label&quot;:&quot;Fokkink_2022_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_human_immunoglobulin_g/HumanImmunoglobulinG_Fokkink2022_final.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Valenzuela_2025_MG_ADL&quot;,&quot;label&quot;:&quot;Valenzuela_2025 \u00b7 MG-ADL&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_human_immunoglobulin_g/pd_Valenzuela_2025_MG_ADL.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# Human immunoglobulin G

- **generic name:** Human immunoglobulin G
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00028](https://go.drugbank.com/drugs/DB00028) · **PubChem:** none

## Start here

> **Fokkink_2022_base** — <span class="pk-badge pk-badge--neutral">Not simulated</span> patients with Guillain–Barré syndrome, n = 192. [Run it in the simulator](drugs/drug_human_immunoglobulin_g/HumanImmunoglobulinG_Fokkink2022_base.md?tab=Simulation) · [record](drugs/drug_human_immunoglobulin_g/HumanImmunoglobulinG_Fokkink2022_base.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fokkink_2022_base](drugs/drug_human_immunoglobulin_g/HumanImmunoglobulinG_Fokkink2022_base.md) | ▶ model + simulator | 2-compartment, IV | 4 | Fokkink WJR et al., Population Pharmacokinetic Modelling of…, Clinical pharmacokinetics (2022) | [10.1007/s40262-022-01136-z](https://doi.org/10.1007/s40262-022-01136-z) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [↳ final](drugs/drug_human_immunoglobulin_g/HumanImmunoglobulinG_Fokkink2022_final.md) | ▶ model + simulator | 2-compartment, IV | 4 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Valenzuela_2025_MG_ADL](drugs/drug_human_immunoglobulin_g/pd_Valenzuela_2025_MG_ADL.md) | MG-ADL ← total serum IgG · delayed effect through an effect compartment | ▶ model + simulator | Valenzuela B et al., Nipocalimab Dose Selection in Generaliz…, CPT: pharmacometrics & syst… (2025) | [10.1002/psp4.70109](https://doi.org/10.1002/psp4.70109) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 04:57 | 18:39 | 2/0/0 | 0/1/0 | 0/0/0 | 715,492/70,594 | einfracz / qwen3.8-27b | 24 | 22/2 | 24/0 | 0 |

## Coverage

- **PubMed hits:** 615 matched, 103 returned
- **screened:** 27  ·  **relevant:** 7
- **records:** 2  ·  extracted 2  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ledgerwood_2015.pdf` | Ledgerwood JE et al., Safety, pharmacokinetics and neutraliza…, Clinical and experimental i… (2015) | popPK | 10 | [10.1111/cei.12692](https://doi.org/10.1111/cei.12692) | [26332605](https://pubmed.ncbi.nlm.nih.gov/26332605) | The study reports quantitative PK parameters (clearance 0.016 l/h, half-life 15 days) for VRC01, a human immunoglobulin G monoclonal antibody, in healthy adults. |
| `Lee_2021.pdf` | Lee JL et al., Population pharmacokinetic modelling of…, British journal of clinical… (2021) | popPK | 10 | [10.1111/bcp.14712](https://doi.org/10.1111/bcp.14712) | [33377197](https://pubmed.ncbi.nlm.nih.gov/33377197) | The paper describes a population PK study for IVIG (human immunoglobulin G) and reports model structure (one-compartment, CL, Vd), but the specific numeric parameter values are not present in the provided evidence text. |
| `Mahmood_2020.pdf` | Mahmood I et al., Considerations for pharmacokinetic asse…, International immunopharmac… (2020) | popPK | 10 | [10.1016/j.intimp.2020.106358](https://doi.org/10.1016/j.intimp.2020.106358) | [32135491](https://pubmed.ncbi.nlm.nih.gov/32135491) | The paper reports quantitative pharmacokinetic parameters (clearance and half-life) for Gammagard (human immunoglobulin G) in neonates, with specific numeric values provided in the abstract. |
| `Navarro-Mora_2022.pdf` | Navarro-Mora G et al., Pharmacokinetic modeling and simulation…, International immunopharmac… (2022) | popPK | 10 | [10.1016/j.intimp.2021.108472](https://doi.org/10.1016/j.intimp.2021.108472) | [35008008](https://pubmed.ncbi.nlm.nih.gov/35008008) | The paper describes a population PK model for IgG in humans, but the specific numeric parameter values (CL, V, ka, etc.) are not present in the provided evidence text. |
| `Rand_1991.pdf` | Rand KH et al., Pharmacokinetics of intravenous immunog…, Journal of clinical pharmac… (1991) | popPK | 10 | [10.1002/j.1552-4604.1991.tb03688.x](https://doi.org/10.1002/j.1552-4604.1991.tb03688.x) | [1662233](https://pubmed.ncbi.nlm.nih.gov/1662233) | The paper reports quantitative pharmacokinetic parameters (half-life, peak concentrations, and total body clearance) for intravenous immunoglobulin (Gammagard) in human bone marrow transplant patients. |
| `Ballow_2003.pdf` | Ballow M et al., Pharmacokinetics and tolerability of a…, Vox sanguinis (2003) | popPK | 9 | [10.1046/j.1423-0410.2003.00286.x](https://doi.org/10.1046/j.1423-0410.2003.00286.x) | [12670369](https://pubmed.ncbi.nlm.nih.gov/12670369) | The study reports quantitative pharmacokinetic parameters (half-life) for human immunoglobulin G (IGIV) in humans, with values explicitly stated in the abstract. |
| `Hansbrough_1988.pdf` | Hansbrough JF et al., High dose intravenous immunoglobulin th…, The Pediatric infectious di… (1988) | popPK | 8 |  | [3041358](https://pubmed.ncbi.nlm.nih.gov/3041358) | The study reports quantitative pharmacokinetic parameters (serum half-lives of 47 and 154 hours) for intravenous immunoglobulin in burn patients. |
| `Rand_1989.pdf` | Rand KH et al., Pharmacokinetics of cytomegalovirus spe…, Bone marrow transplantation (1989) | popPK | 8 |  | [2555005](https://pubmed.ncbi.nlm.nih.gov/2555005) | The paper reports quantitative pharmacokinetic parameters (half-life) for human immunoglobulin G (IVIg) in human patients. |

<sub>queue written 2026-12-15 04:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abend_2024 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of MAU868, a specific monoclonal antibody, rather than the general drug class human_immunoglobulin_g (IVIG). |
| popPK | Azuma_1991 | irrelevant | 2 | 2 | The study reports PK parameters for a specific monoclonal antibody (MAb C23) rather than the general drug class "human_immunoglobulin_g" (IVIG), and the specific values are for a different entity. |
| popPK | Baumgartner_2000 | irrelevant | 0 | 0 | The paper describes atomic force microscopy of cadherin interactions using an IgG-Fc fusion protein as a tool, not a pharmacokinetic study of human immunoglobulin G. |
| popPK | Baverel_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of tralokinumab (an anti-IL-13 monoclonal antibody), not human immunoglobulin G (IgG) as a therapeutic drug. |
| popPK | Best_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pentoxifylline, with IVIG serving only as a background treatment for Kawasaki disease. |
| popPK | Boado_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for a HIRMAb-SGSH fusion protein, not for human immunoglobulin G (IgG) itself. |
| popPK | Burbach_1997 | irrelevant | 2 | 0 | The study focuses on anti-HBs immunoglobulin (a specific antibody) rather than human immunoglobulin G (IgG) as a general drug, and no quantitative PK parameters (CL, V, etc.) are reported in the evidence. |
| popPK | Chung_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the monoclonal antibody GC1118, not for human immunoglobulin G (hIgG). |
| popPK | Derdulska_2021 | irrelevant | 0 | 0 | The paper is a clinical guideline for neonatal lupus erythematosus and does not report pharmacokinetic parameters for human immunoglobulin G. |
| popPK | Drabick_1998 | irrelevant | 0 | 0 | The study focuses on the preparation and in vitro/in vivo efficacy of a Polymyxin B-IgG conjugate, not the pharmacokinetic parameters of human immunoglobulin G itself. |
| popPK | Drobyski_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a specific monoclonal antibody (SDZ MSL-109), not the drug human_immunoglobulin_g (IVIG) itself. |
| popPK | Fischer_1990 | irrelevant | 0 | 0 | The paper is a review of clinical therapeutic interventions for sepsis and does not report any quantitative pharmacokinetic parameters for human immunoglobulin G. |
| popPK | Gabriel_2017 | irrelevant | 0 | 0 | The study focuses on AAV gene therapy and mesenchymal stromal cells in mice, using IVIG only as a neutralizing agent, and does not report pharmacokinetic parameters for human immunoglobulin G. |
| popPK | Guo_2022 | irrelevant | 0 | 0 | The study investigates the immunological role of CD36 and mitochondrial DNA in Kawasaki disease patients treated with IVIG, but does not report any pharmacokinetic parameters (CL, V, t1/2) for human immunoglobulin G. |
| popPK | Haraya_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of therapeutic monoclonal antibodies (e.g., motavizumab, VRC01) in mice, not human immunoglobulin G (IVIG) as the subject drug. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | The study focuses on the radiolabeling and immuno-PET imaging of the anti-PD1 antibody JS001 (toripalimab), not the pharmacokinetics of human immunoglobulin G (IgG) as a therapeutic drug. |
| popPK | Ierino_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant soluble Fc gamma receptor II (rsFcγRII), not human immunoglobulin G (IgG), which is only used as a purification ligand or binding partner. |
| popPK | Jeong_2010 | irrelevant | 0 | 0 | The paper investigates virus clearance during the manufacture of plasma derivatives (including IVIG) and does not report pharmacokinetic parameters for human immunoglobulin G. |
| popPK | Jordan_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the subject drug tesidolumab, while human immunoglobulin G (IVIg) is only a co-administered agent affecting tesidolumab's clearance. |
| popPK | Kable_2017 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for BK virus nephropathy treatment and does not report pharmacokinetic parameters (CL, V, etc.) for human immunoglobulin G. |
| popPK | Kuhne_2013 | irrelevant | 0 | 0 | The paper describes the development and efficacy of a monoclonal antibody (BMS-936564/MDX-1338) against CXCR4, not the pharmacokinetics of human immunoglobulin G. |
| popPK | Lee_2021 | relevant | 10 | 0 | The paper describes a population PK study for IVIG (human immunoglobulin G) and reports model structure (one-compartment, CL, Vd), but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Li_1997 | irrelevant | 0 | 0 | The study is an in-vitro virology assay measuring viral neutralization potency (EC50/EC90) of antibodies, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for human immunoglobulin G. |
| popPK | Li_2016 | irrelevant | 0 | 0 | The paper describes the identification of antibody domains binding to CD16A, not the pharmacokinetics of human immunoglobulin G. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of daratumumab, not human immunoglobulin G (IgG) as the subject drug. |
| popPK | Liebman_2007 | irrelevant | 0 | 0 | The text is a review of immune thrombocytopenic purpura (ITP) and its treatments, containing no pharmacokinetic data or quantitative disposition parameters for human immunoglobulin G. |
| popPK | LoBuglio_1989 | irrelevant | 0 | 0 | The study reports pharmacokinetics for a mouse/human chimeric monoclonal antibody (17-1A), not the drug human_immunoglobulin_g (IVIG). |
| popPK | Lobatto_1987 | irrelevant | 2 | 2 | The study measures the clearance of heat-aggregated IgG (AIgG) as a probe for mononuclear phagocyte system function, not the pharmacokinetics of therapeutic human immunoglobulin G (IgG) itself. |
| popPK | Lobatto_1989 | relevant | 4 | 5 | The study reports a half-life for human IgG aggregates in humans, but it is a single-compartment clearance study of an aggregate form rather than a population PK model of standard IgG. |
| popPK | Mohammad_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ANX005 (a C1q inhibitor), not human immunoglobulin G, which is only mentioned as a standard treatment context. |
| popPK | Navarro-Mora_2022 | relevant | 10 | 0 | The paper describes a population PK model for IgG in humans, but the specific numeric parameter values (CL, V, ka, etc.) are not present in the provided evidence text. |
| popPK | Nimmerjahn_2016 | irrelevant | 0 | 0 | The paper is a review of immunomodulation strategies for ITP and does not report quantitative pharmacokinetic parameters for human immunoglobulin G. |
| popPK | ONuallain_2006 | irrelevant | 0 | 0 | The paper focuses on the diagnostic and therapeutic potential of amyloid-reactive antibodies in human sera and IgIV, not on the pharmacokinetic disposition parameters (CL, V, etc.) of human immunoglobulin G. |
| popPK | Okuda_1992 | irrelevant | 0 | 0 | The study is a renal pathology experiment in rats where human immunoglobulin G is used as a tracer for glomerular trapping, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Olsen_1991 | irrelevant | 0 | 0 | The paper describes an in vitro immunological study of Staphylococcus aureus protein A effects on human cells, not a pharmacokinetic study of human immunoglobulin G. |
| popPK | Pain_2004 | irrelevant | 0 | 0 | The study uses human immunoglobulin G as a radiolabeled tracer to measure lymphatic function, not to characterize the pharmacokinetic disposition parameters (CL, V, etc.) of the drug itself. |
| popPK | Pham_2021 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy of carfilzomib for antibody-mediated rejection, with no pharmacokinetic parameters reported for human immunoglobulin G. |
| popPK | Quartier_2011 | irrelevant | 0 | 0 | The paper is a review of IL-1 inhibitors (anakinra, rilonacept, canakinumab) in autoinflammatory diseases and does not report pharmacokinetic parameters for human immunoglobulin G (IgG) as a subject drug. |
| popPK | Redfield_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of obinutuzumab, with IVIG (human immunoglobulin G) serving only as a co-administered agent without reported PK parameters. |
| popPK | Ryan_2010 | irrelevant | 0 | 0 | The paper is a review of rhinosinusitis comorbidities and mentions intravenous immunoglobulin only as a treatment for immunodeficiency, without reporting any pharmacokinetic parameters. |
| popPK | Sarkhel_2014 | irrelevant | 1 | 0 | The study is an in vitro drug release simulation using human IgG as a model protein, not a pharmacokinetic study of human immunoglobulin G as a therapeutic drug. |
| popPK | Sekul_1994 | irrelevant | 1 | 0 | The study focuses on the adverse event of aseptic meningitis and reports only a single qualitative clearance percentage for CSF IgG, lacking a quantitative population pharmacokinetic model or standard disposition parameters (CL, V, ka) for the drug. |
| popPK | Shah_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of monoclonal antibodies (mAbs), not human immunoglobulin G (IgG) as the subject drug, although IVIG is mentioned as a co-administered agent in one mouse dataset. |
| popPK | Stewart_2011 | irrelevant | 0 | 0 | The paper focuses on the engineering of IgG1-Fc variants for improved ADCC activity and binding affinity, not on the pharmacokinetic disposition parameters (CL, V, t1/2) of human immunoglobulin G. |
| popPK | Stucki_2008 | irrelevant | 0 | 0 | The paper focuses on the safety (prion and virus removal) of the manufacturing process for IVIG, not on pharmacokinetic parameters. |
| popPK | Tabrizi_2010 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ABX-IL8 (a monoclonal antibody), not human immunoglobulin G (IgG) as the subject drug. |
| popPK | Ternant_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of infliximab, not human immunoglobulin G (IgG), although IgG is used as a detection reagent. |
| popPK | Ulrichts_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the FcRn antagonist efgartigimod, not human immunoglobulin G (IVIg), which is only used as a comparator agent. |
| popPK | Valenzuela_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug nipocalimab, not for human immunoglobulin G (IgG) as the subject drug. |
| popPK | Vande_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for infliximab, not for human immunoglobulin G (IVIG), which is only a covariate/comparator. |
| popPK | Vugmeyster_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for anti-IL17A/anti-IL22 peptide-antibody fusions, not for human immunoglobulin G (IgG) as the subject drug. |
| popPK | Wan_2020 | irrelevant | 0 | 0 | The paper reports the identification and characterization of neutralizing antibodies against SARS-CoV-2, not the pharmacokinetics of human immunoglobulin G. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for benralizumab (an anti-IL-5R monoclonal antibody), not for human immunoglobulin G (IgG) as a therapeutic drug. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ontamalimab (an anti-MAdCAM-1 monoclonal antibody), not for human immunoglobulin G (IgG) as a subject drug. |
| popPK | Weisman_1989 | irrelevant | 0 | 0 | The study is an immunological/efficacy trial in rats measuring survival and bacterial clearance, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for human immunoglobulin G. |
| popPK | Winer_2014 | irrelevant | 0 | 0 | The paper is a general review of Guillain-Barré syndrome that mentions IVIg pharmacokinetics only in the context of ongoing research, without reporting any quantitative PK parameters or models for human immunoglobulin G. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for daratumumab, not human immunoglobulin G (IgG). |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper describes the development of a bioanalytical method for an antibody-drug conjugate (exatecan) and does not report pharmacokinetic parameters for human immunoglobulin G. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_immunoglobulin_g%5D&amp;body=Drug%3A%20human_immunoglobulin_g%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_immunoglobulin_g%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 04:54 UTC</sub>
