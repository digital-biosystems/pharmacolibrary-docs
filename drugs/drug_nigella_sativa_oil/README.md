<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nigella sativa oil&quot;}]"></div>

# Nigella sativa oil

- **generic name:** Nigella sativa oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB28165](https://go.drugbank.com/drugs/DB28165) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Mustapha_2026_OD](drugs/drug_nigella_sativa_oil/pd_Mustapha_2026_OD.md) | Optical density at 585 nm (OD₅₈₅) ← Nigella sativa oil · direct sigmoid Emax (Hill) effect | — | Mustapha I et al., Preliminary In Vitro Evaluation of the…, Cureus (2026) | [10.7759/cureus.108151](https://doi.org/10.7759/cureus.108151) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 23:04 | 27:28 | 0/0/0 | 0/1/0 | 0/0/0 | 955,850/24,597 | einfracz / qwen3.8-27b | 35 | 2/33 | 35/0 | 0 |

## Coverage

- **PubMed hits:** 129 matched, 122 returned
- **screened:** 30  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abamor_2018 | irrelevant | 0 | 0 | This is an in vitro study focusing on the antileishmanial activity and formulation characterization of nanoparticles, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Abbas_2026 | irrelevant | 0 | 0 | The study focuses on the formulation and pharmacodynamic effects of a topical gel containing Mupirocin and Nigella sativa oil for psoriasis in mice, not on the systemic pharmacokinetics (CL, V, etc.) of Nigella sativa oil. |
| popPK | Abo-Neima_2023 | irrelevant | 0 | 0 | The paper describes antibacterial, antiviral, and wound healing efficacy studies, containing no pharmacokinetic data such as clearance, volume, or half-life. |
| popPK | Abukhader_2013 | irrelevant | 0 | 0 | This is a review article discussing the anticancer potential of Thymoquinone (a constituent of Nigella sativa) and does not report original quantitative pharmacokinetic parameters for the drug or its constituents. |
| popPK | Abutaima_2024 | irrelevant | 2 | 5 | The study reports pharmacokinetic parameters for prednisolone (the probe drug), not for nigella_sativa_oil (black seed oil), which is the interacting agent. |
| popPK | Adiwidjaja_2021 | irrelevant | 0 | 0 | The study investigates the effect of nigella sativa oil on the pharmacokinetics of gliclazide, making it a herb-drug interaction study where the subject drug for PK parameter reporting is gliclazide, not nigella sativa oil. |
| popPK | Ahjel_2024 | irrelevant | 0 | 0 | The paper focuses on the synthesis, in vitro xanthine oxidase inhibition, and formulation of novel compounds and nigella sativa oil, containing no pharmacokinetic or disposition parameters. |
| popPK | Ahmad_2020 | irrelevant | 1 | 1 | The study evaluates the pharmacokinetics of thymoquinone (a specific constituent) rather than nigella sativa oil as the subject drug. |
| popPK | Ahmad_2023 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory efficacy and microbiological clearance of Salmonella in broilers, not the pharmacokinetics of Nigella sativa oil. |
| popPK | Ahmad_2025 | irrelevant | 0 | 0 | The study evaluates immunomodulatory and protective efficacy against Salmonella in chicks, reporting no pharmacokinetic parameters (clearance, volume, half-life). |
| popPK | Ahmed_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug glimepiride, while nigella_sativa_oil (black seed oil) is only used as an excipient/formulation component for the SNEDDS system. |
| popPK | Ahmed_2022_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glimepiride in rats, with black seed oil serving only as a drug delivery vehicle/comparator, and no PK parameters for black seed oil itself are reported. |
| popPK | Ahmed_2024 | irrelevant | 0 | 0 | The study is an in silico analysis of individual phytocompounds (epicatechin, apigenin, kaempferol) from Nigella sativa for anticancer properties, not a pharmacokinetic study of the oil itself as a drug. |
| popPK | Al-Jenoobi_2013 | irrelevant | 0 | 0 | Nigella sativa is a co-administered agent used to probe cyclosporine pharmacokinetics, not the subject drug. |
| popPK | Al-Mohizea_2015 | irrelevant | 1 | 0 | This study investigates the effect of Nigella sativa on the pharmacokinetics of sildenafil (the subject drug), making Nigella sativa a co-administered agent rather than the primary subject for which PK parameters are reported. |
| popPK | Al-Okbi_2018 | irrelevant | 0 | 0 | The study measures biochemical markers (AST, ALT, creatinine) and fatty acid composition, not pharmacokinetic parameters. |
| popPK | Al-Rajhi_2024 | irrelevant | 0 | 0 | The paper reports in vitro antimicrobial, antioxidant, and cytotoxic activities as well as chemical composition, but contains no pharmacokinetic data (CL, V, t1/2, etc.) for nigella sativa oil. |
| popPK | Alam_2020 | irrelevant | 0 | 0 | Nigella sativa is used as a co-administered herb to study its interaction with amlodipine, not as the subject drug for PK parameter estimation. |
| popPK | Alberdi-Cedeño_2023 | irrelevant | 0 | 0 | This is an in vitro digestion study analyzing lipid hydrolysis and oxidation, not a pharmacokinetic study with disposition parameters. |
| popPK | Ali_2015 | irrelevant | 0 | 0 | The study focuses on the toxicological and biochemical effects of thymoquinone (active ingredient of Nigella sativa) on cisplatin-induced toxicity in rats, not on the pharmacokinetic disposition parameters (CL, V, etc.) of Nigella sativa oil or thymoquinone. |
| popPK | Ali_2021 | irrelevant | 0 | 0 | This is a review of in silico, in vitro, and clinical studies on propolis and honey for COVID-19, with no pharmacokinetic modeling or quantitative disposition parameters for nigella sativa oil. |
| PGx | Aljumaili_2020 | not_relevant | 0 | 0 | The paper investigates the efficacy of a Newcastle disease vaccine using black seed oil as an adjuvant, containing no information on pharmacogenomics or pharmacokinetic parameters of nigella sativa oil. |
| popPK | Alkahtani_2022 | irrelevant | 0 | 0 | This is a pharmacodynamic study measuring antinociceptive activity (pain response) in rats, with no quantitative pharmacokinetic parameters (CL, V, ka, etc.) reported. |
| popPK | Alkharfy_2013 | irrelevant | 0 | 0 | The study investigates the effect of Nigella sativa on the pharmacokinetics of carbamazepine, not the pharmacokinetics of Nigella sativa itself. |
| popPK | Alkharfy_2013_2 | irrelevant | 0 | 0 | The study evaluates the effect of Nigella sativa as an herbal co-administered agent on the pharmacokinetics of phenytoin, not the PK parameters of Nigella sativa itself. |
| popPK | Alkharfy_2015 | irrelevant | 1 | 1 | The study analyzes the pharmacokinetics of thymoquinone (a specific metabolite/constituent), not nigella_sativa_oil as the subject drug. |
| popPK | Alkharfy_2021 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of clopidogrel (the subject drug), with nigella sativa acting as a co-administered herbal agent/comparator. |
| popPK | Allam_2026 | irrelevant | 0 | 0 | This is a systematic review of clinical trials focusing on urolithiasis treatment outcomes (stone passage, pain relief) rather than a pharmacokinetic study reporting quantitative disposition parameters for nigella sativa oil. |
| popPK | Alrashedi_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine A (CsA) and the effect of thymoquinone (a component of nigella sativa oil) on CsA, not the PK of nigella sativa oil itself. |
| popPK | Alsanosi_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of epigenetic effects and molecular docking, containing no pharmacokinetic parameters (CL, V, ka, etc.) for nigella sativa oil. |
| popPK | Alshehri_2026 | irrelevant | 1 | 0 | This is a general review of Nigella sativa constituents and medicinal potential that mentions pharmacokinetics but provides no specific quantitative disposition parameters (CL, V, etc.) or compartmental models for the oil. |
| popPK | Arab_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for neuropathy and does not report any pharmacokinetic parameters for nigella sativa oil. |
| popPK | Ashraf_2023 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of Nigella sativa for COVID-19 and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Atay_2025 | irrelevant | 0 | 0 | The study is an in vitro investigation of bioaccessibility and Caco-2 cell permeability, not an in vivo pharmacokinetic study reporting disposition parameters like CL, V, or half-life. |
| popPK | Ateeq_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for docetaxel, while Nigella sativa oil is used only as an excipient in the formulation. |
| popPK | Azad_2024 | irrelevant | 0 | 0 | The study focuses on the in vitro synthesis and characterization of drug delivery beads (encapsulation efficiency, release profile) rather than reporting pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Badary_1999 | irrelevant | 0 | 0 | The study investigates the nephroprotective and antitumor effects of thymoquinone (a constituent of Nigella sativa oil) combined with ifosfamide, but does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for Nigella sativa oil or thymoquinone. |
| popPK | Banerjee_2010 | irrelevant | 0 | 0 | The study is an in-vitro structure-activity relationship investigation of Thymoquinone analogs for cytotoxicity and apoptosis, reporting no pharmacokinetic parameters for nigella sativa oil or its constituents. |
| popPK | Banerjee_2010_2 | irrelevant | 0 | 0 | The paper is a mechanistic review of thymoquinone's anti-cancer properties and explicitly notes that bioavailability/PK studies are warranted but not presented, containing no quantitative PK parameters. |
| popPK | Bordoni_2019 | irrelevant | 0 | 0 | The study is an in-vitro analysis of antioxidant and anti-inflammatory properties in cell cultures and does not report any pharmacokinetic parameters (e.g., clearance, volume of distribution) for nigella sativa oil. |
| popPK | Butt_2019 | irrelevant | 0 | 0 | The study evaluates antioxidant and anti-proliferative activities of thymoquinone in vitro and does not report pharmacokinetic parameters. |
| popPK | Ciesielska-Figlon_2021 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity/proliferation assay, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Dajani_2016 | irrelevant | 0 | 0 | This is a narrative review of pharmacological and toxicological properties that explicitly states pharmacokinetics have not yet been determined, providing no quantitative PK parameters. |
| popPK | Damayanti_2025 | irrelevant | 0 | 0 | The study is an in vitro pharmaceutical formulation and release study for caffeine, not a pharmacokinetic study of nigella sativa oil disposition. |
| popPK | Darakhshan_2025 | irrelevant | 0 | 0 | The study is a materials science investigation into the mechanical and biological properties of a wound dressing containing Nigella sativa oil, not a pharmacokinetic study. |
| popPK | Effenberger_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic/cancer cell efficacy study and reports no pharmacokinetic parameters for nigella sativa oil. |
| popPK | Eftekhar_2022 | irrelevant | 0 | 0 | The study evaluates the effect of thymoquinone (a Nigella sativa component) on the pharmacokinetics of 5-fluorouracil, not the pharmacokinetics of Nigella sativa oil itself. |
| popPK | El-Dakhakhny_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition (IC50) and does not report pharmacokinetic parameters such as clearance or volume for Nigella sativa oil. |
| popPK | El_2023 | irrelevant | 0 | 0 | The paper discusses Al-hijamah (wet cupping therapy) as an adjuvant for viral hepatitis and mentions *Nigella sativa* only as a general prophetic medicine remedy without providing any pharmacokinetic data or quantitative disposition parameters. |
| popPK | Elhabal_2025 | irrelevant | 0 | 0 | The paper focuses on the formulation and anticancer efficacy of fisetin-loaded Nigella sativa nanovesicles, not on the pharmacokinetic parameters of Nigella sativa oil itself. |
| popPK | Elseweidy_2018 | irrelevant | 0 | 0 | The study focuses on the metabolic effects (insulin signaling, IDE activity) of Nigella sativa oil, not on the pharmacokinetic disposition parameters (CL, V, t1/2) of the oil itself. |
| popPK | Emeka_2014 | irrelevant | 0 | 0 | The study evaluates the antimalarial efficacy of Nigella sativa oil in a malaria model, not its pharmacokinetic disposition parameters. |
| popPK | Finlay_2010 | irrelevant | 0 | 0 | The paper investigates the mechanistic activation of sialidase by thymoquinone in cells, not the pharmacokinetic disposition of nigella sativa oil. |
| popPK | Gedik_2027 | irrelevant | 0 | 0 | The study is an in-vitro cellular and computational study of thymoquinone (a constituent) and does not report pharmacokinetic parameters for nigella sativa oil. |
| popPK | Ghitman_2018 | irrelevant | 0 | 0 | The study is an in-vitro formulation and drug release study of indomethacin nanocarriers containing Nigella sativa oil, not a pharmacokinetic study measuring disposition parameters for the oil itself. |
| popPK | H_2023 | irrelevant | 0 | 0 | The paper is a narrative review of clinical trials regarding efficacy in COVID-19 and contains no quantitative pharmacokinetic parameters or compartmental models for Nigella sativa. |
| popPK | Hadi_2026 | irrelevant | 0 | 0 | The study evaluates the anticancer efficacy and biochemical safety of Nigella sativa oil in mice and cells, reporting tumor volumes and serum markers, but does not measure or report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the oil or its components. |
| popPK | Hammad_2016 | irrelevant | 0 | 0 | The study investigates the nephroprotective effect of thymoquinone on renal function (GFR, RBF) in rats, not the pharmacokinetic disposition parameters of Nigella sativa oil or its metabolites. |
| popPK | Hossain_2023 | irrelevant | 1 | 0 | The study focuses on behavioral motor skills in mice and in silico ADMET predictions for individual constituents, not actual pharmacokinetic profiling or disposition parameters for nigella sativa oil. |
| popPK | Hu_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sapindoside B, a specific saponin metabolite/compound extracted from Nigella sativa seeds, rather than the pharmacokinetic parameters of nigella_sativa_oil itself. |
| popPK | Iqbal_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for thymoquinone (a constituent), not for nigella sativa oil itself. |
| popPK | Jahan_2025 | irrelevant | 0 | 0 | The paper is a review focused on transdermal delivery of colchicine where Nigella sativa oil serves only as an excipient/permeation enhancer, not the subject drug for PK modeling. |
| popPK | Jakaria_2018 | irrelevant | 0 | 0 | The paper is a review of thymoquinone (TQ), a compound isolated from Nigella sativa, rather than a pharmacokinetic study of nigella_sativa_oil itself, and does not report quantitative disposition parameters for the oil. |
| popPK | Jon_2025 | irrelevant | 0 | 0 | The paper is a review of donepezil delivery systems and does not report pharmacokinetic parameters for nigella_sativa_oil. |
| popPK | Kaleem_2024 | irrelevant | 0 | 0 | The study investigates the anticancer efficacy and mechanism of thymoquinone (an active compound in nigella sativa oil) but does not report pharmacokinetic parameters (CL, V, etc.). |
| popPK | Kamel_2025 | irrelevant | 0 | 0 | The paper reports antimicrobial, antioxidant, and in-vitro hemostatic properties of seed oils, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for nigella sativa oil. |
| popPK | Kazi_2023 | irrelevant | 0 | 0 | The study investigates curcumin and piperine SNEDDS formulations using black seed oil as an excipient, not pharmacokinetic parameters for nigella_sativa_oil itself. |
| popPK | Kocyigit_2026 | irrelevant | 0 | 0 | This is a comprehensive review of pharmacokinetic and pharmacodynamic interactions between anti-asthma drugs and medicinal plants, not a primary study reporting quantitative disposition parameters for Nigella sativa oil. |
| popPK | Koka_2010 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of thymoquinone (a constituent of nigella sativa oil) on cancer cells and does not report pharmacokinetic parameters. |
| popPK | Kolac_2026 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of thymoquinone (a compound from Nigella sativa) on cellular stress pathways, reporting no pharmacokinetic parameters (CL, V, t1/2, etc.) for Nigella sativa oil or thymoquinone. |
| PGx | Korany_2011 | not_relevant | 0 | 0 | The study investigates the prophylactic effect of Nigella sativa oil against toxicity in rats and does not report any pharmacogenomic analysis or gene variants affecting the drug's PK or PD parameters. |
| popPK | Kus_2018 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antiproliferative and antiapoptotic effects on cancer cell lines, reporting no pharmacokinetic parameters. |
| popPK | Lang_2013 | irrelevant | 0 | 0 | The study investigates the chemopreventive efficacy and molecular mechanisms (Wnt signaling, apoptosis) of Thymoquinone in mice, containing no pharmacokinetic data such as clearance, volume, or half-life. |
| popPK | Latif_2011 | irrelevant | 0 | 0 | The study investigates the immunological efficacy of Nigella sativa in broilers and contains no pharmacokinetic data or disposition parameters. |
| popPK | Lupidi_2012 | irrelevant | 1 | 0 | This is an in-vitro binding study (FTIR/fluorescence) of thymoquinone to a protein, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| popPK | Maher_2026 | irrelevant | 0 | 0 | The study focuses on in vitro antibacterial and antioxidant properties and uses in silico predictions (not experimental PK data) for compound safety profiles. |
| popPK | Mohammed_2016 | irrelevant | 0 | 0 | The paper describes chemical composition, extraction methods, and antioxidant properties of Nigella sativa oil, containing no pharmacokinetic data. |
| popPK | Mohammed_2019 | irrelevant | 0 | 0 | The study focuses on structural characterization and in vitro antimicrobial/cytotoxicity, not pharmacokinetics. |
| popPK | Moradi_2020 | irrelevant | 0 | 0 | The paper is a review of nanoformulations for neurodegenerative disorders and does not report original quantitative pharmacokinetic parameters for nigella_sativa_oil. |
| popPK | Mustapha_2026 | irrelevant | 0 | 0 | The paper is an in vitro antimicrobial study evaluating zones of inhibition and IC50 against bacteria, containing no pharmacokinetic parameters. |
| popPK | Okeola_2011 | irrelevant | 0 | 0 | The study focuses on antimalarial and antioxidant biological activities, not pharmacokinetics. |
| popPK | Oliyaei_2023 | irrelevant | 0 | 0 | The study focuses on the anti-obesity effects of fucoxanthin in rats, with Nigella sativa oil used only as a comparator or component of the nanoemulsion system, and no PK parameters are reported. |
| popPK | Oysu_2014 | irrelevant | 0 | 0 | The study evaluates clinical efficacy of topical nasal application and does not report pharmacokinetic parameters. |
| popPK | Rashid_2023 | irrelevant | 1 | 1 | The paper focuses on green synthesis of silver nanoparticles and uses in silico tools (Swiss-ADME) to predict properties of individual isolated compounds, not in vivo pharmacokinetic parameters for nigella sativa oil itself. |
| popPK | Rathore_2023 | relevant | 8 | 4 | The study reports pharmacokinetic parameters (Vd, t1/2, AUC) for thymoquinone (the active constituent of Nigella sativa oil) in rats, with AUC values explicitly provided in the text but other parameters referenced to figures not included. |
| popPK | Roney_2024 | irrelevant | 0 | 0 | The paper is an in silico/computational study evaluating quinones from Nigella sativa as inhibitors of a viral enzyme, not a pharmacokinetic study of nigella_sativa_oil. |
| popPK | Saberi_2021 | irrelevant | 0 | 0 | The paper evaluates the in vivo antileishmanial efficacy of a herbal ointment in mice and does not report any pharmacokinetic parameters for Nigella sativa oil. |
| popPK | Said_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating therapeutic outcomes in COVID-19 patients and does not report any pharmacokinetic parameters for Nigella sativa. |
| popPK | Seo_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing clinical efficacy (asthma symptoms) and safety of Nigella sativa oil, but it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| PGx | Seo_2026 | not_relevant | 0 | 0 | The paper is a review of defined natural products and does not report a pharmacogenomic effect (gene variant/phenotype) on the PK/PD of Nigella sativa oil. |
| popPK | Shahba_2022 | irrelevant | 0 | 0 | The paper focuses on the in vitro formulation and physicochemical optimization of SNEDDS, providing no pharmacokinetic data (such as clearance or volume) for nigella_sativa_oil (black seed oil) or its components. |
| PGx | Shahba_2025 | not_relevant | 0 | 0 | The study evaluates formulation effects on pharmacokinetics in rats, not pharmacogenomic effects of gene variants. |
| popPK | Shalaby_2013 | irrelevant | 0 | 0 | The study is an in vitro investigation of the nematocidal effect of Nigella sativa oil on worm cuticles, not a pharmacokinetic study. |
| popPK | Sharma_2025 | irrelevant | 2 | 0 | The paper is a narrative review of thymoquinone (a metabolite/active compound) and lacks original quantitative pharmacokinetic parameter values (CL, V, etc.). |
| popPK | Shaukat_2023 | irrelevant | 1 | 0 | This is a review article that discusses the pharmacological mechanisms of Nigella sativa without providing original quantitative pharmacokinetic parameter values (e.g., CL, V, t1/2). |
| popPK | Shehata_2022 | irrelevant | 0 | 0 | The study is a formulation and in vitro release kinetics optimization study for pioglitazone loaded in nigella sativa oil nanoemulsions, with in vivo assessment of glycemic effect in rats only; no pharmacokinetic parameters (CL, V, t1/2) for nigella sativa oil or its components are reported. |
| popPK | Taleb_2023 | irrelevant | 0 | 0 | This is a review article where nigella sativa is discussed only as a co-administered herb interacting with phenytoin, not as the subject of a pharmacokinetic parameter study. |
| popPK | Tekbaş_2023 | irrelevant | 0 | 0 | The study explicitly states that TQ was not detectable in serum after oral intake, making a pharmacokinetic study non-viable, and no quantitative disposition parameters (CL, V, t1/2) were reported. |
| popPK | Tunç_2026 | irrelevant | 0 | 0 | The study is a safety and hematology assessment in neonatal lambs and does not report any quantitative pharmacokinetic parameters (e.g., CL, V, t1/2) for nigella sativa oil. |
| popPK | Udu_2021 | irrelevant | 0 | 0 | The study focuses on antimalarial activity and resistance selection in a mouse model, not pharmacokinetic disposition parameters. |
| popPK | Ugur_2016 | irrelevant | 0 | 0 | The paper reports in vitro antibacterial MICs and cytotoxicity, not pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Umer_2024 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical trials focusing on treatment efficacy for COVID-19, containing no pharmacokinetic parameter data. |
| popPK | Usmani_2019 | irrelevant | 0 | 0 | The study is an in-vitro formulation and cytotoxicity evaluation of a drug delivery system, not a pharmacokinetic study of Nigella sativa oil. |
| popPK | Verma_2022 | irrelevant | 0 | 0 | The paper is a review of the neuropharmacological potential of Thymoquinone (a constituent of Nigella Sativa) without reporting original quantitative pharmacokinetic parameter values for nigella_sativa_oil. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | The paper is a review on green nanoemulsion formulations and does not contain pharmacokinetic data for nigella sativa oil. |
| popPK | Wienkötter_2008 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects on trachea contraction and mucociliary clearance, not pharmacokinetic parameters. |
| popPK | Zafeer_2012 | irrelevant | 0 | 0 | The study is an in vitro investigation of antioxidant protection by thymoquinone and does not report pharmacokinetic parameters for nigella_sativa_oil. |
| popPK | Zakarial_2020 | irrelevant | 3 | 2 | The study measures the pharmacokinetics of thymoquinone (an isolated metabolite/compound) encapsulated in nanoparticles, not the whole drug nigella_sativa_oil, and the reported parameters are primarily radioactivity-based biodistribution metrics rather than standard population PK for the oil itself. |
| popPK | Zor_2020 | irrelevant | 0 | 0 | The paper is an in-vitro genotoxicity study (micronucleus assay) and contains no pharmacokinetic parameters for nigella_sativa_oil. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | The paper describes various unrelated drugs (T3D-959, GM6, PMOs, Xenon, nimodipine) and contains no data on nigella_sativa_oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnigella_sativa_oil%5D&amp;body=Drug%3A%20nigella_sativa_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nigella_sativa_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
