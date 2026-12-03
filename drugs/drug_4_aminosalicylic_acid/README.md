<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J04A&quot;,&quot;href&quot;:&quot;atc/J04A.md&quot;},{&quot;label&quot;:&quot;4-aminosalicylic acid&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;D_4AminosalicylicAcid_de2014_reference&quot;,&quot;label&quot;:&quot;de_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_4_aminosalicylic_acid/D_4AminosalicylicAcid_de2014_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_4AminosalicylicAcid_Sy2015_reference&quot;,&quot;label&quot;:&quot;Sy_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_4_aminosalicylic_acid/D_4AminosalicylicAcid_Sy2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# 4-aminosalicylic acid

- **generic name:** 4-aminosalicylic acid
- **ATC codes:** `J04AA01`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

4-Aminosalicylic acid is an antimycobacterial antibiotic used to treat tuberculosis and inflammatory bowel conditions such as Crohn's disease. It is typically taken by mouth.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q229924](https://www.wikidata.org/wiki/Q229924), [Wikipedia](https://en.wikipedia.org/wiki/4-Aminosalicylic_acid?oldid=1363283465) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Start here

> **de_2014_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> tuberculosis patients with and without HIV coinfection receiving antiretroviral therapy, n = 73. [Run it in the simulator](drugs/drug_4_aminosalicylic_acid/D_4AminosalicylicAcid_de2014_reference.md?tab=Simulation) · [record](drugs/drug_4_aminosalicylic_acid/D_4AminosalicylicAcid_de2014_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [de_2014_reference](drugs/drug_4_aminosalicylic_acid/D_4AminosalicylicAcid_de2014_reference.md) | ▶ model + simulator | 1-compartment, oral | 4 | LizanneDe Kock Division of Clinical Pharmacology Faculty of Medicine and Health Sciences Stellenbosch University Cape Town South Africa et al., Pharmacokinetics of para-Aminosalicylic… (2014) | [10.1128/AAC.03073-14](https://doi.org/10.1128/AAC.03073-14) |
| <span class="pk-rf" hidden data-species="unknown" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_cmax</sub> | [Sy_2015_reference](drugs/drug_4_aminosalicylic_acid/D_4AminosalicylicAcid_Sy2015_reference.md) | ▶ model + simulator | 1-compartment, oral | 4 (+1 cov.) | SherwinK BSy Department of Pharmaceutics College of Pharmacy University of Florida Gainesville Florida USA et al., N-Acetyltransferase Genotypes and the P… (2015) | [10.1128/AAC.04049-14](https://doi.org/10.1128/AAC.04049-14) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated (param-derived)</span></td><td>A model built from values the paper reported (a non-compartmental analysis, a review's typical values), not one it fitted: it runs and no check contradicts it, but it is not the paper's model. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 11:59 | 0:22 | 2/0/0 | 0/0/0 | 0/0/0 | 88,782/242 | einfracz / qwen3.8-27b | 4 | 22/1 | 1/2 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abulfathi_2020 | irrelevant |  |  | This is a narrative review summarizing historical literature and does not present original population-pharmacokinetic modeling or compartmental parameters for 4-aminosalicylic acid. |
| popPK | Aguilar_2023 | irrelevant |  |  | The paper is a review article that only briefly mentions para-aminosalicylic acid without reporting any quantitative pharmacokinetic parameters or population-PK models for it. |
| popPK | Allgayer_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of radical scavenging properties, not a pharmacokinetic study reporting disposition parameters. |
| PD | Allgayer_1992 | not_relevant | 0 | 0 | The paper reports in vitro radical scavenging activity using ESR spectroscopy and IC50 values, not a population pharmacodynamic or exposure-response model. |
| popPK | Azadkhan_1982 | irrelevant | 3 | 2 | The study focuses on sulphasalazine and sulphapyridine, with 5-ASA only mentioned as a metabolite lacking serum concentration data or detailed PK parameters. |
| popPK | Bayoumy_2025 | irrelevant |  |  | The paper develops a population pharmacokinetic model for thioguanine, with 4-aminosalicylic acid only mentioned as a covariate affecting thioguanine clearance and no PK parameters reported for it. |
| popPK | Bayram_2008 | irrelevant | 0 | 0 | The paper reports in-vitro enzyme inhibition kinetics (IC50, Ki) for carbonic anhydrase, not pharmacokinetic disposition parameters. |
| PD | Bayram_2008 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition data (IC50) and mechanism, not a population pharmacodynamic or exposure-response model in vivo. |
| popPK | Belfield-Simpson_2025 | irrelevant | 0 | 0 | The paper investigates burn pit combustion products and asthma in mice, with no mention of 4-aminosalicylic acid or pharmacokinetic parameters. |
| popPK | Berends_2019 | irrelevant |  |  | The paper is a review article that only provides qualitative pharmacokinetic descriptions and references to tables without reporting extractable quantitative PK parameters or population models for aminosalicylic acid. |
| popPK | Choi_2025 | irrelevant | 0 | 0 | The paper studies bacteriophage therapy for Acinetobacter baumannii and does not involve the drug 4-aminosalicylic acid. |
| popPK | Chung_2015 | irrelevant | 0 | 0 | The study investigates peptide amphiphile micelles, not 4-aminosalicylic acid. |
| popPK | Cipolla_2017 | irrelevant | 0 | 0 | The paper studies cerebral blood flow and stroke outcomes in rats, not the pharmacokinetics of 4-aminosalicylic acid. |
| popPK | Collins_2020 | irrelevant |  |  | The paper is a broad review on gut microbiome-mediated xenobiotic metabolism and contains no quantitative pharmacokinetic parameters for 4-aminosalicylic acid. |
| popPK | Dallmeier_2024 | irrelevant | 0 | 0 | The paper is a neuropathology study on Alzheimer's disease and does not involve the drug 4-aminosalicylic acid. |
| popPK | Govers_2014 | irrelevant | 0 | 0 | The paper is a microbiology study on protein aggregation in E. coli and does not involve 4-aminosalicylic acid or pharmacokinetics. |
| popPK | Gómez_2025 | irrelevant | 0 | 0 | The paper describes a laser treatment study for onychomycosis and contains no data regarding 4-aminosalicylic acid or pharmacokinetic parameters. |
| popPK | Hayes_2025 | irrelevant | 0 | 0 | The paper is a clinical study on swallowing dysfunction after esophageal surgery and does not report pharmacokinetic parameters for 4-aminosalicylic acid. |
| popPK | Hesham_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological evaluation of novel salicylic acid derivatives, not a pharmacokinetic study of 4-aminosalicylic acid. |
| PD | Hesham_2026 | not_relevant | 0 | 0 | The paper reports in vitro synthesis and bio-evaluation (IC50 values) of novel derivatives, not a population pharmacodynamic or exposure-response model for 4-aminosalicylic acid. |
| popPK | Kaskar_2019 | irrelevant | 0 | 0 | The paper describes a biomechanical model of cerebrospinal fluid dynamics in glaucoma and does not involve the drug 4-aminosalicylic acid. |
| popPK | Mazaheri_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a PASylated antibody fragment (certolizumab), not 4-aminosalicylic acid. |
| popPK | Nishida_2026 | irrelevant |  |  | The paper is a clinical review on ulcerative colitis management using 5-aminosalicylic acid and contains no pharmacokinetic parameters or models for 4-aminosalicylic acid. |
| popPK | Parvez_2022 | irrelevant |  |  | The paper focuses on tenofovir pharmacokinetics, with para-aminosalicylic acid serving only as a co-administered perpetrator drug in a drug-drug interaction study. |
| popPK | Radiom_2021 | irrelevant | 0 | 0 | The paper studies the rheological properties of human respiratory mucus and contains no pharmacokinetic data for 4-aminosalicylic acid. |
| popPK | Raicevic_2023 | irrelevant | 0 | 0 | The paper studies cerebrospinal fluid flow in mice and does not involve the drug 4_aminosalicylic_acid. |
| popPK | Raicevic_2023_2 | irrelevant | 0 | 0 | The paper studies cerebrospinal fluid flow and perivascular space geometry in mice, not the pharmacokinetics of 4-aminosalicylic acid. |
| popPK | Saleh_2025 | irrelevant |  |  | 4-aminosalicylic acid is used only as a chemical scaffold for synthesizing new derivatives, and no quantitative pharmacokinetic parameters are reported. |
| popPK | Salem_2021 | irrelevant |  |  | The paper focuses exclusively on in vitro formulation development and dissolution testing of 4-aminosalicylic acid cocrystals, containing no pharmacokinetic data or modeling. |
| popPK | Shapira-Galitz_2021 | irrelevant | 0 | 0 | The paper studies dysphagia and carbonated water, not the pharmacokinetics of 4-aminosalicylic acid. |
| popPK | Stigler_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of phosphotriesterase enzymes (PTE-1, PTE-2, PTE-3) and the nerve agent VX, not 4-aminosalicylic acid. |
| popPK | Suneela_2013 | irrelevant |  |  | The paper focuses on prodrug synthesis and ex vivo stability, reporting only qualitative pharmacokinetic observations without quantitative compartmental or population-PK parameters for 4-aminosalicylic acid. |
| PD | Suneela_2013 | not_relevant | 1 | 0 | The paper describes prodrug synthesis and efficacy in an animal model without performing population pharmacodynamic or exposure-response modeling. |
| popPK | Tang_2024 | irrelevant |  |  | The paper focuses on a nanoformulation for 5-aminosalicylic acid rather than 4-ASA and reports only in vitro release and biodistribution data without quantitative systemic pharmacokinetic parameters or modeling. |
| popPK | Tanigawara_1990 | irrelevant | 0 | 0 | The provided evidence contains no text, data, or parameters, only library service headers. |
| popPK | Tithof_2019 | irrelevant | 0 | 0 | The paper is a fluid dynamics study on cerebrospinal flow in periarterial spaces and does not involve the drug 4-aminosalicylic acid. |
| popPK | Tornhamre_1989 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on enzyme inhibition, not a pharmacokinetic study, and contains no disposition parameters for 4-aminosalicylic acid. |
| PD | Tornhamre_1989 | not_relevant | 0 | 0 | The paper reports in vitro IC50 values from cell suspension experiments, not a population pharmacodynamic or exposure-response model with estimated parameters. |
| popPK | Verma_2023 | irrelevant | 0 | 0 | The paper is an obstetric study on emergency hysterectomy and contains no pharmacokinetic data for 4-aminosalicylic acid. |
| popPK | Wang_2012 | irrelevant | 0 | 0 | The paper is a review of pulmonary alveolar proteinosis and does not mention 4-aminosalicylic acid or report any pharmacokinetic parameters. |
| popPK | Wang_2025 | irrelevant |  |  | This is a narrative review on nanocarrier formulations for 5-aminosalicylic acid and contains no quantitative pharmacokinetic parameters or modeling data for 4-aminosalicylic acid. |
| popPK | Wintjens_2024 | irrelevant | 0 | 0 | The paper studies a UPy-PEG hydrogel delivery system and does not report pharmacokinetic parameters for 4_aminosalicylic_acid. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study investigates Atractylodes lancea in a metabolic syndrome model and does not involve 4-aminosalicylic acid. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper investigates mitophagy mechanisms in diabetic cardiomyopathy and does not study the pharmacokinetics of 4-aminosalicylic acid. |
| popPK | Zilly_1977 | irrelevant | 0 | 0 | The paper focuses on rifampicin pharmacokinetics and drug interactions; 4-aminosalicylic acid is only mentioned as a co-administered agent affecting rifampicin absorption, with no PK parameters reported for it. |
| popPK | unknown_2022 | irrelevant | 0 | 0 | no_text gate: only 37 chars of text extracted (&lt; 400) |
| popPK | Çelikmen_2016 | irrelevant | 0 | 0 | The study investigates acetaminophen and mannitol in rats, not 4-aminosalicylic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B4_aminosalicylic_acid%5D&amp;body=Drug%3A%204_aminosalicylic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_4_aminosalicylic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-07-15 09:22 UTC</sub>
