<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pentetic acid&quot;}]"></div>

# Pentetic acid

- **generic name:** Pentetic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14007](https://go.drugbank.com/drugs/DB14007) · **PubChem:** none
- **molar mass:** 393.349 g/mol (C14H23N3O10) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Pentetate">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Gracia_2025_reference](drugs/drug_pentetic_acid/PenteticAcid_Gracia2025_reference.md) | — | 1-compartment (no model) | 0 | Gracia M et al., A population pharmacokinetic approach t…, Pediatric nephrology (Berli… (2025) | [10.1007/s00467-025-06828-9](https://doi.org/10.1007/s00467-025-06828-9) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 15:59 | 19:31 | 0/1/0 | 0/0/0 | 0/0/0 | 759,619/31,761 | einfracz / qwen3.8-27b | 17 | 11/6 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 2015 matched, 187 returned
- **screened:** 17  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Homer_1977.pdf` | Homer LD et al., Physiological parameters of indicator d…, The American journal of phy… (1977) | popPK | 8 | [10.1152/ajpheart.1977.233.3.H350](https://doi.org/10.1152/ajpheart.1977.233.3.H350) | [333944](https://pubmed.ncbi.nlm.nih.gov/333944) | The study reports PK parameters (clearance, volume of distribution) for DTPA (pentetic acid) in dogs, but specific numeric values are not present in the provided abstract text. |
| `Baxter_1991.pdf` | Baxter AB et al., AUR Memorial Award 1991. Immunogenicity…, Investigative radiology (1991) | pd | 5 | [10.1097/00004424-199112000-00001](https://doi.org/10.1097/00004424-199112000-00001) | [1722486](https://www.ncbi.nlm.nih.gov/pubmed/1722486) | metadata signals extractable PD data (IC50) |
| `Nanjaraj_2015.pdf` | Nanjaraj Urs AN et al., Inhibitory potential of three zinc chel…, Toxicon : official journal… (2015) | pd | 4 | [10.1016/j.toxicon.2014.11.224](https://doi.org/10.1016/j.toxicon.2014.11.224) | [25447774](https://www.ncbi.nlm.nih.gov/pubmed/25447774) | metadata signals extractable PD data (IC50) |
| `Şahin_2016.pdf` | Şahin A et al., Investigation of inhibition of human gl…, Journal of enzyme inhibitio… (2016) | pd | 4 | [10.1080/14756366.2016.1178735](https://doi.org/10.1080/14756366.2016.1178735) | [27143114](https://www.ncbi.nlm.nih.gov/pubmed/27143114) | metadata signals extractable PD data (IC50) |
| `Šimeček_2013.pdf` | Šimeček J et al., A cyclen-based tetraphosphinate chelato…, Chemistry (Weinheim an der… (2013) | pd | 4 | [10.1002/chem.201300338](https://doi.org/10.1002/chem.201300338) | [23613345](https://www.ncbi.nlm.nih.gov/pubmed/23613345) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 15:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aloj_2002 | irrelevant | 0 | 0 | The paper focuses on radiolabeling cholecystokinin B receptor imaging agents (CCK8 analogs) and does not report pharmacokinetic parameters for pentetic acid. |
| popPK | Alvarez_2012 | irrelevant | 0 | 0 | The study uses DTPA (diethylenetriaminepentaacetic acid) as a diagnostic agent to measure GFR, not as the subject drug for PK parameter estimation. |
| popPK | Anderson_1993 | irrelevant | 0 | 0 | The paper studies copper-labeled chelate-albumin conjugates for blood pool imaging, not the pharmacokinetics of pentetic acid. |
| popPK | Anderson_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiopharmaceutical 64Cu-TETA-octreotide, not pentetic acid. |
| popPK | Antoniou_2006 | irrelevant | 0 | 0 | The study investigates the clearance of technetium-99m-DTPA, a diagnostic radiopharmaceutical, not the pharmacokinetics of pentetic acid. |
| popPK | Aras_2012 | irrelevant | 0 | 0 | The study uses Technetium-99m DTPA as a diagnostic tracer to measure GFR, not as a subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | Aydin_2015 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA (a radiopharmaceutical) as a diagnostic agent to measure GFR, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Baek_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mRNA therapeutics (mRNA-3927, mRNA-3705, mRNA-3210), not for the drug pentetic_acid. |
| popPK | Barber_1985 | irrelevant | 0 | 0 | The paper focuses on radiation dosimetry for technetium-99m DTPA, not the pharmacokinetic parameters of pentetic acid. |
| popPK | Barrowcliffe_1986 | irrelevant | 0 | 0 | The study investigates the pulmonary clearance of vasoactive intestinal peptide (VIP) and uses DTPA (diethylene triamine pentaacetate) as a comparator, not pentetic acid (DTPA is a different chemical entity from pentetic acid, which is a chelating agent often used for metal ion removal, whereas DTPA is a different chelator; even if they were confused, the subject drug is VIP). |
| popPK | Barthez_2001 | irrelevant | 0 | 0 | The study concerns 99mTc-pentetate (a radiopharmaceutical for imaging), not pentetic acid (DTPA) as a pharmacokinetic subject, and no PK parameters for pentetic acid are reported. |
| popPK | Baughman_1996 | irrelevant | 0 | 0 | The paper is a review of radionuclide imaging techniques for lung disease and does not report pharmacokinetic parameters for pentetic acid as a drug. |
| popPK | Bauman_1998 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic tracer to measure GFR, not as a subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | Bennett_1989 | irrelevant | 0 | 0 | The study investigates the clearance of 99mTc-DTPA (a radiotracer) from bronchial mucosa, not the pharmacokinetics of pentetic acid (DTPA) as a systemic drug. |
| popPK | Bitner_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of radiolabeled pokeweed mitogen, human serum albumin, and DTPA, not pentetic acid. |
| popPK | Blacker_2007 | irrelevant | 0 | 0 | The paper studies lymphatic function in geckos using Tc-99m-DTPA as a tracer, not the pharmacokinetics of pentetic acid. |
| popPK | Bodet-Milin_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the bispecific antibody TF2 and the radiolabeled peptide IMP288, not for pentetic acid. |
| popPK | Boerman_1999 | irrelevant | 0 | 0 | The study focuses on the tumor targeting and biodistribution of radiolabeled chelates (DTPA/diDTPA) in a pretargeting model, not the pharmacokinetic parameters (CL, V, etc.) of pentetic acid as a therapeutic drug. |
| popPK | Bos_1992 | irrelevant | 0 | 0 | The study measures the pulmonary clearance of 99mTc-DTPA (a diagnostic radiotracer) in rabbits, not the systemic pharmacokinetics of pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Brasch_1997 | irrelevant | 0 | 0 | The study focuses on tumor angiogenesis using a gadolinium-based MRI contrast agent (Gd-DTPA) in rats, not the pharmacokinetics of pentetic acid. |
| popPK | Brown_1995 | irrelevant | 0 | 0 | The study evaluates 99mTc-DTPA as a diagnostic agent for measuring glomerular filtration rate, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Bunting_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Indium-111 DTPA-heparin, not pentetic acid. |
| popPK | Chandarana_2015 | irrelevant | 0 | 0 | The study uses a gadolinium-based MRI contrast agent (gadolinium-EOB-DTPA) to measure liver perfusion, not the pharmacokinetics of pentetic acid (DTPA) itself. |
| popPK | ChangLai_1999 | irrelevant | 0 | 0 | The study investigates the pulmonary clearance of the diagnostic radiotracer (99m)Tc DTPA, not the pharmacokinetics of pentetic acid. |
| popPK | Cheng_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of MRI contrast agents (Gadomer and Gd-DTPA) in rabbits, not pentetic acid. |
| popPK | Cheng_2009 | irrelevant | 0 | 0 | The paper describes MRI contrast agents (Gd-labeled dendrimers in polymersomes) and does not study the pharmacokinetics of pentetic acid. |
| popPK | Chiou_2004 | irrelevant | 0 | 0 | The paper uses DTPA (diethylenetriaminepentaacetic acid) as a diagnostic radiotracer for renal function, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Coates_1986 | irrelevant | 0 | 0 | The paper discusses 99mTc-DTPA as a diagnostic agent for pulmonary epithelial permeability, not the pharmacokinetics of pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Coates_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of [99mTc]DTPA (diethylenetriaminepentaacetic acid), not pentetic acid (DTPA is a different chelating agent, and the context is pulmonary clearance of a radiotracer, not the specific drug pentetic acid). |
| popPK | Correa_2003 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic aerosol agent to predict radiation pneumonitis, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Dayanc_2008 | irrelevant | 0 | 0 | The paper is a surgical study on ureteropelvic junction obstruction using DTPA as a diagnostic radiotracer, not a pharmacokinetic study of pentetic acid. |
| popPK | De_2022 | irrelevant | 0 | 0 | The paper is a meta-analysis of drug disposition in cystic fibrosis patients and does not report pharmacokinetic parameters for pentetic acid. |
| popPK | Dean_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gadolinium DTPA and gadolinium chloride, not pentetic acid. |
| popPK | Decristoforo_2000 | irrelevant | 0 | 0 | The paper evaluates the pharmacokinetics of radiolabeled octreotide (a somatostatin analog), not pentetic acid. |
| popPK | Deep_2009 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic imaging agent for lung clearance in PCP, not as a pharmacokinetic study of pentetic acid disposition. |
| popPK | Di_2025 | irrelevant | 0 | 0 | The paper is a review of alpha-emitting radionuclides for cancer therapy and does not contain any pharmacokinetic data for pentetic acid. |
| popPK | Dixon_2017 | irrelevant | 0 | 0 | The study measures lung fluid clearance using 99mTc-DTPA as a diagnostic tracer, not the pharmacokinetics of pentetic acid. |
| popPK | Donahue_2001 | irrelevant | 0 | 0 | The study focuses on carboplatin pharmacokinetics and GFR estimation, not pentetic acid. |
| popPK | Dubovsky_1988 | irrelevant | 0 | 0 | The paper is a review of radionuclide imaging agents (specifically 99mTc-DTPA) for renal transplants and does not report pharmacokinetic parameters for pentetic acid. |
| popPK | Durbin_1989 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of EDTA and DTPA, not pentetic acid. |
| popPK | Edwards_2000 | irrelevant | 0 | 0 | The study uses Tc-99m DTPA as a diagnostic aerosol to measure pulmonary epithelial integrity, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Effros_1986 | irrelevant | 0 | 0 | The paper discusses 99mTc-DTPA (diethylenetriaminepentaacetic acid) as a diagnostic radiotracer for lung clearance, not pentetic acid (DTPA) as a pharmacokinetic subject drug. |
| popPK | Eshima_1992 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of the radiopharmaceutical Technetium-99m MAG3, not pentetic acid. |
| popPK | Eskild-Jensen_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of technetium Tc 99m pentetate (a diagnostic radiopharmaceutical), not pentetic acid (DTPA), which is a different chemical entity. |
| popPK | Finogenova_2026 | irrelevant | 0 | 0 | The paper is a review of radionuclide-labeled nanoparticles (131I, 177Lu, 188Re) for cancer therapy and does not mention pentetic acid or report its pharmacokinetic parameters. |
| popPK | Fraile_1989 | irrelevant | 0 | 0 | The paper studies 99mTc-DTPA and 99mTc-MAG3, not pentetic acid, and contains no PK parameters for the target drug. |
| popPK | Fu_2020 | irrelevant | 0 | 0 | The study investigates a bismuth chelate using DPTA (diethylenetriaminepentaacetic acid), not pentetic acid (DTPA), and focuses on CT contrast properties rather than pentetic acid PK. |
| popPK | Ge_2026 | irrelevant | 0 | 0 | The paper focuses on cancer nanomedicine and AI simulation, with no mention of pentetic acid or its pharmacokinetics. |
| popPK | Gracia_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for 51Cr-EDTA and 99mTc-DTPA, not pentetic acid. |
| popPK | Graham_1982 | irrelevant | 0 | 0 | The study evaluates CSF shunt patency using technetium-99m DTPA and does not involve pentetic acid or its pharmacokinetics. |
| popPK | Gref_2009 | irrelevant | 0 | 0 | The study measures the clearance of the radiotracer 99mTc-DTPA for GFR estimation, not the pharmacokinetics of the drug pentetic acid (DTPA). |
| popPK | Groth_1989 | irrelevant | 0 | 0 | The study investigates the pulmonary clearance of 99mTc-DTPA (a diagnostic radiotracer) and does not report pharmacokinetic parameters for pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Gschwend_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gadoxetic acid (Gd-EOB-DTPA), not pentetic acid. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Haimerl_2016 | irrelevant | 0 | 0 | The study focuses on Gd-EOB-DTPA (gadoxetic acid) and ICG for liver function assessment, not pentetic acid. |
| popPK | Hazar_2009 | irrelevant | 0 | 0 | The study uses DTPA (diethylenetriaminepentaacetic acid) as a diagnostic agent to measure GFR, not pentetic acid (DTPA chelate) as the subject drug for PK parameter estimation. |
| popPK | Heisen_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the MRI contrast agent Gd-DTPA, not pentetic acid. |
| popPK | Hernández_2020 | irrelevant | 0 | 0 | The paper is a review on imaging-based assessment of hepatic transporter activity and does not report pharmacokinetic parameters for pentetic acid. |
| popPK | Homer_1977 | relevant | 8 | 2 | The study reports PK parameters (clearance, volume of distribution) for DTPA (pentetic acid) in dogs, but specific numeric values are not present in the provided abstract text. |
| popPK | Hooper_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of iohexol and iopamidol (iodinated contrast agents) for GFR assessment, not pentetic acid. |
| popPK | Horikoshi_2006 | irrelevant | 0 | 0 | The study uses Indium-111 DTPA as a diagnostic tracer for CSF leakage, not as a pharmacokinetic study of pentetic acid (DTPA) disposition parameters. |
| popPK | Huang_2000 | irrelevant | 0 | 0 | The study uses gadolinium-diethylenetriamine pentaacetic acid (Gd-DTPA) as an MRI contrast agent to assess rheumatoid arthritis, not as a subject drug for pharmacokinetic analysis. |
| popPK | Huckle_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of C2E2 (a DTPA diethyl ester analog) and its chelation properties, not pentetic acid (DTPA) itself, and DTPA is only used as a comparator in in vitro binding assays. |
| popPK | Ibrahim_2008 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic agent to measure GFR, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Isawa_1995 | irrelevant | 0 | 0 | The paper is a review of pulmonary nuclear medicine techniques and does not contain any pharmacokinetic data for pentetic acid. |
| popPK | Jackson_1986 | irrelevant | 0 | 0 | The study uses DTPA as a diagnostic radiotracer to measure renal function in patients with renovascular hypertension, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Jacobs_1985 | irrelevant | 0 | 0 | The study measures the pulmonary clearance of a diagnostic radiotracer (99mTc-DTPA) in patients with sarcoidosis, not the pharmacokinetic parameters of pentetic acid as a therapeutic drug. |
| popPK | Jain_2016 | irrelevant | 0 | 0 | The paper studies 68Ga-labeled fatty acids for cardiac imaging and does not involve pentetic acid. |
| popPK | Jefferies_1984 | irrelevant | 0 | 0 | The study measures pulmonary epithelial permeability using 99mTc-DTPA as a diagnostic tracer, not the pharmacokinetics of pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Jefferies_1993 | irrelevant | 0 | 0 | The study measures the pulmonary clearance of 99mTc-DTPA (a diagnostic radiotracer) in lambs, not the pharmacokinetics of pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Kampa_2003 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic tracer to measure glomerular filtration rate in dogs, rather than studying the pharmacokinetics of pentetic acid as a therapeutic drug. |
| popPK | Karacavus_2015 | irrelevant | 0 | 0 | The study uses Tc-99m DTPA as a diagnostic radiotracer for mucociliary clearance in lung disease, not as a pharmacokinetic study of pentetic acid disposition. |
| popPK | Kastl_2014 | irrelevant | 0 | 0 | The paper focuses on plutonium biokinetics and DTPA (diethylenetriaminepentaacetic acid) decorporation, not pentetic acid (DTPA is a different chelator, and the study is about plutonium, not the PK of pentetic acid itself). |
| popPK | Katsuramaki_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Tc-99m-GSA (a diagnostic radiopharmaceutical) for liver function assessment, not the disposition of pentetic acid. |
| popPK | Kim_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Gd-DTPA and Gd-albumin, not pentetic acid. |
| popPK | Klassen_1992 | irrelevant | 0 | 0 | The study uses [99mTc]DTPA as a diagnostic agent to measure glomerular filtration rate (GFR), not to characterize the pharmacokinetic parameters of pentetic acid itself. |
| popPK | Kopecky_1987 | irrelevant | 0 | 0 | The study uses DTPA (diethylenetriamine pentaacetic acid) as a diagnostic radiotracer to measure renal clearance, not as a subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | Kotzerke_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 99mTc-pertechnegas, not pentetic acid. |
| popPK | Krasniqi_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of radiolabeled single-domain antibodies (sdAbs) targeting CD20, not pentetic acid. |
| popPK | Krishnamurthy_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiopharmaceutical 117mSn(4+)DTPA, not pentetic acid (DTPA) itself, and does not report PK parameters for pentetic acid. |
| popPK | Kurugol_2020 | irrelevant | 0 | 0 | The study uses 99mTc DTPA (diethylenetriamine pentaacetic acid) as a reference standard for GFR measurement, not pentetic acid (DTPA) as the subject drug for PK parameter estimation. |
| popPK | LaFrance_1988 | irrelevant | 0 | 0 | The study uses DTPA (diethylenetriaminepentaacetic acid) as a diagnostic agent to measure GFR, not pentetic acid (DTPA chelate for lead poisoning), and does not report PK parameters for pentetic acid. |
| popPK | Lee_2003 | irrelevant | 0 | 0 | The study uses gadopentetate dimeglumine (a gadolinium-based MRI contrast agent) as a diagnostic probe to measure GFR, not as the subject drug for PK parameter estimation. |
| popPK | Li_2006 | irrelevant | 0 | 0 | The paper studies a dual-labeled RGD peptide imaging probe in mice, not the pharmacokinetics of pentetic acid. |
| popPK | Lilius_2022 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a radiotracer to image glymphatic flow, not to characterize the pharmacokinetics of pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Liu_2003 | irrelevant | 0 | 0 | The study focuses on nuclear medicine pretargeting in mice using 99mTc and 111In, and does not report pharmacokinetic parameters for pentetic acid. |
| popPK | Locke_2014 | irrelevant | 0 | 0 | The study uses DTPA (diethylene triamine penta-acetic acid) as a diagnostic imaging probe to measure airway liquid absorption, not as a subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | MacDiarmid_2000 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic agent to measure renal function in spinal cord injury patients, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Man_1987 | irrelevant | 0 | 0 | The study measures pulmonary epithelial permeability using 99mTc-DTPA as a diagnostic tracer, not the pharmacokinetics of pentetic acid (DTPA) as a therapeutic drug. |
| popPK | McAfee_1989 | irrelevant | 0 | 0 | The study uses DTPA (diethylenetriaminepentaacetic acid) as a radiodiagnostic agent to assess renal function in rats, not as a subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | McCoy_2021 | irrelevant | 0 | 0 | The paper is a machine learning study on knowledge graph link prediction for drug repurposing in COVID-19 and does not contain any pharmacokinetic data for pentetic acid. |
| popPK | Miller_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methotrexate, not pentetic acid. |
| popPK | Milutinovic_1975 | irrelevant | 0 | 0 | The study uses DTPA (pentetic acid) as a diagnostic marker to measure glomerular filtration rate, not to characterize its own pharmacokinetic parameters. |
| popPK | Mistretta_1989 | irrelevant | 0 | 0 | The study investigates the effect of Ambroxol on lung permeability using 99Tc-DTPA as a diagnostic tracer, not the pharmacokinetics of pentetic acid. |
| popPK | Mitra_1997 | irrelevant | 0 | 0 | The study investigates the pharmacology of pulmonary vascular occlusion and thromboxane in dogs using Tc-99m DTPA as a diagnostic tracer, not the pharmacokinetics of pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Mohs_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Gd-DTPA cystine copolymers, not pentetic acid. |
| popPK | Montgomery_1989 | irrelevant | 0 | 0 | The study investigates oxygen toxicity using Tc-DTPA as a diagnostic marker for lung permeability, not the pharmacokinetics of pentetic acid. |
| popPK | Moran_1985 | irrelevant | 0 | 0 | The study investigates renal failure pathophysiology using inulin and DTPA as probe solutes, not pentetic acid. |
| popPK | Mosayebnia_2014 | irrelevant | 0 | 0 | The study investigates the in vitro iron-chelating activity of a DTPA conjugate in cell lines, not the pharmacokinetics of pentetic acid. |
| popPK | Mougin-Degraef_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of radiolabeled liposomes, not pentetic acid. |
| popPK | Munkert_2019 | irrelevant | 0 | 0 | The paper studies a radiotracer (99mTc-DTPA-DIG) for cancer imaging, not the pharmacokinetics of pentetic acid. |
| popPK | Murad_2007 | irrelevant | 0 | 0 | The study focuses on the delivery of gemcitabine and Gd-DTPA to the primate brainstem, and does not involve pentetic acid or its pharmacokinetics. |
| popPK | Murase_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 99Tc(m)-GSA (a diagnostic radiopharmaceutical), not pentetic acid (DTPA) as a therapeutic drug. |
| popPK | Mårtensson_1998 | irrelevant | 0 | 0 | The study focuses on 51Cr-EDTA (a different chelating agent) for GFR measurement, not pentetic acid (DTPA), and does not report PK parameters for pentetic acid. |
| popPK | Nally_1985 | irrelevant | 0 | 0 | The study uses Technetium-99m DTPA as a diagnostic imaging agent for renal blood flow in dogs, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Nath_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fludarabine (specifically its metabolite F-Ara-A), not pentetic acid. |
| popPK | Neeb_2009 | irrelevant | 0 | 0 | The study focuses on pulmonary blood flow quantification using Gd-DTPA as a contrast agent, not the pharmacokinetics of pentetic acid. |
| popPK | Nickel_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of In-111 labeled monoclonal antibodies and In-111-DTPA (diethylene triamine pentaacetic acid), not pentetic acid (DTPA) as a subject drug for PK parameter extraction. |
| popPK | Nilsson_1997 | irrelevant | 0 | 0 | The study measures pulmonary clearance of [99mTc]DTPA and [99mTc]albumin, not pentetic acid. |
| popPK | Nofiele_2015 | irrelevant | 0 | 0 | The study evaluates a manganese porphyrin MRI contrast agent in rats and does not involve pentetic acid. |
| popPK | Nolan_2009 | irrelevant | 0 | 0 | The study investigates gadolinium diethylenetriamine pentaacetic acid (Gd-DTPA), not pentetic acid (DTPA), as a marker for glomerular filtration rate. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain pharmacokinetic data for pentetic acid. |
| popPK | Okada_2016 | irrelevant | 0 | 0 | The study investigates Gd-EOB-DTPA (a contrast agent), not pentetic acid, and focuses on image enhancement timing rather than pharmacokinetic parameters. |
| popPK | Ostrowitzki_1998 | irrelevant | 0 | 0 | The study focuses on MRI contrast agent performance (gadopentetate) in a glioma model, not the pharmacokinetics of pentetic acid. |
| popPK | Pedersen_2000 | irrelevant | 0 | 0 | The study focuses on the relaxivity of Gd-DTPA in rat kidneys, not the pharmacokinetics of pentetic acid. |
| popPK | Pellerin_2007 | irrelevant | 0 | 0 | The study focuses on gadolinium diethylenetriamine pentaacetic acid (Gd-DTPA) in the context of MRI modeling, not pentetic acid (DTPA) pharmacokinetics. |
| popPK | Phan_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of DTPA (diethylene triamine pentaacetic acid) and plutonium, not pentetic acid (DTPA is a different chelator, though related; however, the prompt specifies pentetic_acid, and DTPA is typically distinct or the paper is about Pu-DTPA complex, not pentetic acid specifically as the subject drug for PK parameters in the context of pentetic acid's own disposition). |
| popPK | Pishko_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the MRI contrast agent Gd-DTPA in murine tumors, not pentetic acid. |
| popPK | Platner_1989 | irrelevant | 0 | 0 | The study uses 99mTc-pentetate as a diagnostic tracer to measure pulmonary epithelial permeability in ferrets, not to characterize the pharmacokinetic disposition parameters (CL, V, etc.) of pentetic acid as a therapeutic drug. |
| popPK | Praditpornsilpa_2012 | irrelevant | 0 | 0 | The study uses Tc-DTPA as a diagnostic reference for glomerular filtration rate, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Rabito_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the diagnostic agent Tc-99m DTPA, not pentetic acid (DTPA chelate for heavy metal chelation). |
| popPK | Ravenstijn_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of L-DOPA in rats, not pentetic acid. |
| popPK | Rizvi_2021 | irrelevant | 0 | 0 | The paper describes the synthesis and imaging properties of peptide nanoparticles using DTPA as a chelator, not the pharmacokinetics of pentetic acid (DTPA) itself. |
| popPK | Roberts_1997 | irrelevant | 0 | 0 | The study investigates Gd-DTPA (a gadolinium chelate) as an MRI contrast agent in rats, not the drug pentetic acid (DTPA) for pharmacokinetic parameter estimation. |
| popPK | Sabet_2014 | irrelevant | 0 | 0 | The study measures GFR using Tc-99m-DTPA as a diagnostic probe to assess nephrotoxicity from Lu-177-octreotate, not the pharmacokinetics of pentetic acid itself. |
| popPK | Saito_2013 | irrelevant | 0 | 0 | The study evaluates liver function using Gd-EOB-DTPA (a contrast agent) and does not report pharmacokinetic parameters for pentetic acid. |
| popPK | Samuel_1995 | irrelevant | 0 | 0 | The study investigates the pulmonary clearance of 99mTc-DTPA in thyroid cancer patients and does not involve pentetic acid or its pharmacokinetics. |
| popPK | Sandker_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of anti-PD-L1 antibodies in mice, not pentetic acid. |
| popPK | Sayit_2000 | irrelevant | 0 | 0 | The study uses Tc-99m DTPA as a diagnostic radiotracer to measure pulmonary epithelial permeability, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Schmitt_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of radiolabeled compounds (Tc-pentetate, In-pentetreotide, Tc-HSA) in mice, not the drug pentetic acid (DTPA) as a therapeutic subject. |
| popPK | Schuhmann-Giampieri_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Gd-DTPA (gadolinium-DTPA), not pentetic acid (DTPA), which is a different chemical entity. |
| popPK | Serdar_2001 | irrelevant | 0 | 0 | The study focuses on cimetidine and creatinine clearance for GFR estimation and does not involve pentetic acid. |
| popPK | Smith_1992 | irrelevant | 0 | 0 | The study measures the pulmonary clearance of a diagnostic radiotracer (99mTc-DTPA) to assess lung permeability, not the systemic pharmacokinetic parameters (CL, V, etc.) of pentetic acid as a therapeutic drug. |
| popPK | Soveri_2014 | irrelevant | 0 | 0 | The paper is a systematic review of GFR measurement methods (inulin, EDTA, DTPA, etc.) and does not report pharmacokinetic parameters for pentetic acid. |
| popPK | Springate_1992 | irrelevant | 0 | 0 | The study uses DTPA (diethylenetriaminepentaacetic acid) as a diagnostic marker for GFR, not pentetic acid (DTPA is a different chemical entity from pentetic acid, which is diethylenetriaminepentaacetic acid? No, wait. Pentetic acid IS diethylenetriaminepentaacetic acid (DTPA). Let me double check. Pentetic acid is DTPA. The paper is about DTPA clearance. However, the study is a diagnostic accuracy study for renal function screening, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for the drug itself in a PK sense. It reports GFR values, which is a clearance, but the context is diagnostic screening, not PK modeling of the drug's disposition. More importantly, the prompt asks for PK parameters for the drug. While DTPA clearance is a measure of GFR, it is often used as a reference. Is it a PK study? It's a diagnostic study. The "drug" is used as a probe. The prompt says "pentetic_acid is only a comparator/probe/co-administered/diagnostic agent" -&gt; LOW. |
| popPK | Storgaard_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for gentamicin, not pentetic acid. |
| popPK | Storgaard_2026_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for THC and its metabolite THC-OH, not for pentetic acid. |
| popPK | Sultan_1996 | irrelevant | 0 | 0 | The paper evaluates ureteropelvic junction obstruction using frusemide and Tc-99m DTPA, and does not study pentetic acid or its pharmacokinetics. |
| popPK | Sundberg_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a radiolabeled EGF conjugate ([177Lu]Bz-DTPA-EGF), not pentetic acid. |
| popPK | Susskind_1996 | irrelevant | 0 | 0 | The study measures lung clearance of 99Tcm-DTPA (a diagnostic radiopharmaceutical) to assess lung epithelial permeability, not the systemic pharmacokinetics of pentetic acid. |
| popPK | Syrigos_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 111In-DTPA-labelled pegylated liposomes in mice, not pentetic acid. |
| popPK | Taheri_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Gd-DTPA (gadolinium diethylenetriamine pentaacetic acid), not pentetic acid (DTPA). |
| popPK | Unger_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of liposomal gadolinium-DTPA, not pentetic acid. |
| popPK | Vallée_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Gd-DTPA in dogs, not pentetic acid. |
| popPK | Vallée_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the MRI contrast agent Gd-DTPA, not pentetic acid (DTPA). |
| popPK | Vera_2001 | irrelevant | 0 | 0 | The paper studies a radiolabeled macromolecule (Tc-99m-DTPA-mannosyl-dextran) for sentinel node detection, not the pharmacokinetics of pentetic acid (DTPA) as a drug. |
| popPK | Vidal-Petiot_2021 | irrelevant | 0 | 0 | The study investigates EDTA and DTPA as diagnostic tracers for GFR, not pentetic acid (DTPA) as a therapeutic drug with population PK parameters. |
| popPK | Vivian_1985 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic tracer to measure renal function (GFR and transit time) in children, not to characterize the pharmacokinetic disposition parameters (CL, V, etc.) of pentetic acid itself. |
| popPK | Votion_1998 | irrelevant | 0 | 0 | The study measures the clearance of 99mTc-DTPA (a diagnostic radiotracer) in horses, not the pharmacokinetics of pentetic acid. |
| popPK | Waldman_1987 | irrelevant | 0 | 0 | The paper focuses on the radiochemical stability of 99mTc-DTPA aerosols during nebulization, not the pharmacokinetic parameters of pentetic acid itself. |
| popPK | Wang_1997 | irrelevant | 0 | 0 | The paper studies the radiopharmaceutical [111In]DTPA-folate, not the drug pentetic acid (DTPA) as a subject for pharmacokinetic parameter estimation. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper focuses on the synthesis and biological evaluation of 99mTc-labeled melphalan conjugates, not the pharmacokinetics of pentetic acid. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study investigates the diffusion of Gd-DTPA (an MRI contrast agent), not the pharmacokinetics of pentetic acid (DTPA). |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of Amyloid Beta (Aβ) peptides, not pentetic acid. |
| popPK | Ware_2010 | irrelevant | 0 | 0 | The study uses DTPA (diethylenetriaminepentaacetic acid) as a diagnostic agent to measure GFR, not as the subject drug for PK parameter estimation. |
| popPK | Watanabe_2007 | irrelevant | 0 | 0 | The study investigates pulmonary clearance of 99mTc-DTPA as a diagnostic imaging agent for sarcoidosis, not the pharmacokinetic disposition parameters of pentetic acid (DTPA) itself. |
| popPK | Wells_1993 | irrelevant | 0 | 0 | The study uses 99mTc-DTPA as a diagnostic imaging agent to predict disease progression in fibrosing alveolitis, not as a pharmacokinetic study of pentetic acid (DTPA) disposition parameters. |
| popPK | Widdicombe_1997 | irrelevant | 0 | 0 | The paper uses DTPA (diethylenetriaminepentaacetic acid) as an inert tracer to measure airway surface liquid thickness, not as a subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | Wiendieck_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of iohexol and Tc-99m-DTPA, not pentetic acid. |
| popPK | Witten_1988 | irrelevant | 0 | 0 | The paper uses pentetic acid (DTPA) as a diagnostic tracer to measure alveolar epithelial permeability, not to characterize its pharmacokinetic disposition parameters. |
| popPK | Wong_2006 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of a radioimmunotherapy agent (Y-90-DOTA-cT84.66), not the drug pentetic acid. |
| popPK | Xia_2016 | irrelevant | 0 | 0 | The paper studies a 99mTc-labeled estradiol probe, not pentetic acid (DTPA is only a chelating ligand), and reports no PK parameters for pentetic acid. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | The study investigates the diffusion of Gd-DTPA (a contrast agent) in rat brain extracellular space, not the pharmacokinetics of pentetic acid. |
| popPK | Yoo_2016 | irrelevant | 0 | 0 | The paper focuses on gadolinium-functionalized peptide amphiphile micelles for imaging atherosclerosis in mice and does not study the pharmacokinetics of pentetic acid. |
| popPK | Zeng_2009 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for acyclovir, not pentetic acid. |
| popPK | Zhu_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gadolinium nanoparticles (Gd-NPs) for MRI, not pentetic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpentetic_acid%5D&amp;body=Drug%3A%20pentetic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pentetic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 15:51 UTC</sub>
