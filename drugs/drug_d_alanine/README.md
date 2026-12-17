<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Alanine&quot;}]"></div>

# D-Alanine

- **generic name:** D-Alanine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01786](https://go.drugbank.com/drugs/DB01786) · **PubChem:** [CID 71080](https://pubchem.ncbi.nlm.nih.gov/compound/71080)
- **molar mass:** 89.0932 g/mol (C3H7NO2) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| D-Alanine (d_alanine) | parent | 89.0932 | C3H7NO2 | DrugBank | [71080](https://pubchem.ncbi.nlm.nih.gov/compound/71080) | Kimura_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Tmax' 0.85 L ≠ Q…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Kimura_2024_reference](drugs/drug_d_alanine/DAlanine_Kimura2024_reference.md) | — | 1-compartment (no model) | 2 | Kimura T et al., Kinetic analysis of D-Alanine upon oral…, Amino acids (2024) | [10.1007/s00726-024-03421-6](https://doi.org/10.1007/s00726-024-03421-6) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [McNamara_1990_LDH](drugs/drug_d_alanine/pd_McNamara_1990_LDH.md) | lactate dehydrogenase (LDH) released ← D-alanine · direct sigmoid Emax (Hill) effect | — | McNamara D et al., Dual effect of glycine on NMDA-induced…, The Journal of neuroscience… (1990) | [10.1523/JNEUROSCI.10-12-03970.1990](https://doi.org/10.1523/JNEUROSCI.10-12-03970.1990) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 16:55 | 13:04 | 1/0/0 | 1/0/0 | 0/0/0 | 211,312/94,896 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 68 matched, 60 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mahedero_1990.pdf` | Mahedero Ruiz G et al., [Nutrient absorption rate from the peri…, Nutricion hospitalaria (1990) | popPK | 9 |  | [2078603](https://pubmed.ncbi.nlm.nih.gov/2078603) | The study applies a two-compartment pharmacokinetic model to D-alanine in rats, but the specific numeric parameter values are not present in the provided evidence. |

<sub>queue written 2026-12-15 16:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbruscato_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the opioid peptide analog biphalin, not the drug d-alanine. |
| popPK | Awasthy_2012 | irrelevant | 0 | 0 | The paper is a microbiological study on Mycobacterium tuberculosis growth requirements and drug targets, not a pharmacokinetic study of d-alanine disposition in a host. |
| popPK | Baines_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytoprotection in isolated perfused rat kidneys, not a pharmacokinetic study reporting disposition parameters for D-alanine. |
| popPK | Becker_2014 | irrelevant | 0 | 0 | The paper describes the release mechanism of Staphylococcal protein A from bacterial cell walls and does not involve the pharmacokinetics of the drug d-alanine. |
| popPK | Bhattacharya_2024 | irrelevant | 0 | 0 | The paper is an in silico study of a phytochemical (GMG-ITC) targeting S. aureus, and d-alanine is only mentioned as a bacterial enzyme target (D-Ala:D-Ala ligase), not as the subject drug for PK analysis. |
| popPK | Bhattacharya_2024_2 | irrelevant | 0 | 0 | The paper is an in silico study on T-muurolol as an antibacterial agent and does not report pharmacokinetic parameters for d-alanine. |
| popPK | Boschi_2000 | irrelevant | 0 | 0 | The paper studies a technetium-99m labeled peptide analog containing D-Ala, not the pharmacokinetics of the drug d-alanine itself. |
| popPK | Caravano_1981 | irrelevant | 0 | 0 | The paper studies the immunological response to bacterial peptidoglycan in mice, where D-alanine is mentioned only as a structural component of the antigen, not as a drug subject to pharmacokinetic analysis. |
| popPK | Castellnou_2025 | irrelevant | 2 | 0 | The study reports qualitative biodistribution and SUV metrics from PET imaging in mice, but does not provide quantitative compartmental pharmacokinetic parameters (CL, V, ka) for D-alanine. |
| popPK | Chu_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nafarelin acetate and LHRH, not d-alanine. |
| popPK | Estacion_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell lysis where d-alanine is used as a negative control, not a pharmacokinetic study. |
| popPK | Fichna_2006 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological assay measuring G-protein activation by opioid peptides, not a pharmacokinetic study of d-alanine. |
| popPK | Hartvig_1986 | irrelevant | 0 | 0 | The study investigates the kinetics of 11C-labelled enkephalin peptides (including DALA) in rhesus monkeys, not the pharmacokinetics of the drug d-alanine. |
| popPK | Jeya_2011 | irrelevant | 0 | 0 | The paper is a review of glycopeptide antibiotics (vancomycin, teicoplanin) and does not report pharmacokinetic parameters for d-alanine. |
| popPK | Johansson_1994 | irrelevant | 0 | 0 | The paper is an immunohistochemical study on psoriasis treatment with Peptide T, not a pharmacokinetic study of d-alanine. |
| popPK | Jung_1984 | irrelevant | 0 | 0 | The study investigates the in-vitro mechanism of sodium-alanine cotransport in Xenopus oocytes, not the pharmacokinetic disposition parameters (CL, V, etc.) of D-alanine in a biological system. |
| popPK | Kalenikova_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug dalargin, not d-alanine, and d-alanine is only a component of the peptide structure. |
| popPK | Kennedy_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of estradiol and testosterone in rainbow trout, not d-alanine. |
| popPK | Kjølbye_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the antiarrhythmic peptide ZP123, not the drug d-alanine. |
| popPK | Konrad_2023 | irrelevant | 0 | 0 | The paper describes the development and evaluation of a radiopharmaceutical ([99mTc]Tc-PentixaTec) for imaging, not the pharmacokinetics of the drug d-alanine. |
| popPK | Lee_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of [D-ala2, D-leu5]enkephalin, not the drug d_alanine. |
| popPK | Lew_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of synthetic endopeptidase inhibitors (cFP-AAY-pAB and analogues), not d-alanine, which is only mentioned as a structural substituent in the analogues. |
| popPK | Liederer_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of opioid peptide prodrugs (DADLE and [D-Ala2,Leu5]-Enk), not the drug d_alanine. |
| popPK | Lindqvist_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the opioid peptide DAMGO, not the drug d-alanine. |
| popPK | Liu_1999 | irrelevant | 0 | 0 | The study focuses on the transport kinetics of beta-alanine in rat hepatocytes, not the pharmacokinetics of d-alanine. |
| popPK | Ma_2016 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a radiolabeled RGD peptide, not the drug d-alanine. |
| popPK | Mahedero_1990 | relevant | 9 | 0 | The study applies a two-compartment pharmacokinetic model to D-alanine in rats, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | McBride_2009 | irrelevant | 0 | 0 | The paper describes a radiolabeling method for a peptide (IMP 449) containing d-Ala residues, not the pharmacokinetics of the drug d-alanine itself. |
| popPK | McNamara_1990 | irrelevant | 0 | 0 | The study is an in-vitro neurotoxicity/pharmacology experiment measuring LDH release and receptor potency (EC50), not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for D-alanine. |
| popPK | Morgan_2012 | irrelevant | 0 | 0 | The paper focuses on the receptor binding and anti-proliferative activity of GnRH analogues (peptides), not the pharmacokinetics of the drug d_alanine. |
| popPK | Mu_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not d-alanine, which is only mentioned as part of the biosensor's chemical structure. |
| popPK | Murphy_1987 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on neuroblastoma cells focusing on receptor binding and cAMP formation, not a pharmacokinetic study of d-alanine. |
| popPK | Ouyang_2002 | irrelevant | 0 | 0 | The study focuses on the synthesis and conformational analysis of an opioid peptide prodrug, not the pharmacokinetics of d-alanine. |
| popPK | Ozverel_2026 | irrelevant | 0 | 0 | The study focuses on the antimicrobial efficacy of a piperazine-chalcone hybrid, and d-alanine is only mentioned as a target enzyme (d-alanine:d-alanine ligase) in molecular docking, not as the subject drug for PK analysis. |
| popPK | Poplawski_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a radiolabeled FAP inhibitor (PNT6555) which contains d-Ala as a structural component, not on d-Alanine as the subject drug. |
| popPK | Rahimi_2024 | irrelevant | 0 | 0 | The paper focuses on peptide theranostics targeting CCK2R, not the pharmacokinetics of the drug d-alanine. |
| popPK | Rao_2000 | irrelevant | 0 | 0 | The study focuses on a radiolabeled peptide (99Tcm-TP765) for imaging, not the pharmacokinetics of d-alanine as a subject drug. |
| popPK | Schröder_1991 | irrelevant | 0 | 0 | The study investigates placental transfer and uptake mechanisms in guinea pigs, not the systemic pharmacokinetic disposition parameters (CL, V, t1/2) of d-alanine as a drug. |
| popPK | Shrestha_2018 | irrelevant | 0 | 0 | The paper investigates the role of d-alanine as a germination signal for C. difficile spores, not its pharmacokinetic disposition. |
| popPK | Shuvo_2026 | irrelevant | 0 | 0 | The study focuses on the antimicrobial activity of Azadirachta indica extracts and docking against D-alanine--D-alanine ligase, not the pharmacokinetics of d-alanine itself. |
| popPK | Srivastava_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of vancomycin against Mycobacterium tuberculosis, and d-alanine is only mentioned as a structural component of the bacterial cell wall target, not as the subject drug for PK analysis. |
| popPK | Subramanian_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the peptide drug AMG 416 (etelcalcetide), not the drug d-alanine itself, which is merely a component of the peptide's structure. |
| popPK | Suszka-Świtek_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of GnRH analogs (buserelin and dalarelin), not the drug d-alanine. |
| popPK | Szeto_2001 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for opioid peptides (DAMGO, DALDA, [Dmt1]DALDA), not for the drug d_alanine. |
| popPK | Thakur_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a 99mTc-labeled fibrin peptide (TP 850) for imaging thrombosis, not the drug d-alanine. |
| popPK | Tuinema_2014 | irrelevant | 0 | 0 | The paper is a mechanistic study on host-pathogen interactions involving D-alanine as a substrate for an enzyme, not a pharmacokinetic study of D-alanine as a drug. |
| popPK | Umstätter_2020 | irrelevant | 0 | 0 | The paper focuses on vancomycin conjugates and uses d-Ala-d-Ala only as a blocking agent in mechanistic experiments, not as the subject of a pharmacokinetic study. |
| popPK | Vallon_1998 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of an angiotensin analog ([7-D-Ala]-Ang 1-7) on renal function, not the pharmacokinetics of the drug d-alanine. |
| popPK | Wang_2003 | irrelevant | 0 | 0 | The study investigates the physiological effects of opioid peptides (including DADLE) on airway mucociliary transport and water flux, not the pharmacokinetics of d-alanine. |
| popPK | Wei_2019 | irrelevant | 0 | 0 | The study focuses on the development and evaluation of a radiolabeled peptide tracer (111In-DOTA-DAPTA) for imaging, not the pharmacokinetic parameters of d-alanine itself. |
| popPK | Xiong_2024 | irrelevant | 0 | 0 | The paper describes a nanomedicine system using D-alanine as a targeting ligand for gold nanoparticles, not a pharmacokinetic study of D-alanine as a drug. |
| popPK | Zhang_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and imaging of a radiolabeled Affibody molecule (ZHER2:342), where d-alanine is merely a component of the chelator, not the subject drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_alanine%5D&amp;body=Drug%3A%20d_alanine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_alanine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 16:50 UTC</sub>
