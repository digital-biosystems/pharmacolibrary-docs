<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P-Nitrophenol&quot;}]"></div>

# P-Nitrophenol

- **generic name:** P-Nitrophenol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04417](https://go.drugbank.com/drugs/DB04417) · **PubChem:** [CID 980](https://pubchem.ncbi.nlm.nih.gov/compound/980)
- **molar mass:** 139.1088 g/mol (C6H5NO3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/4-Nitrophenol">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| p-nitrophenol (p_nitrophenol) | parent | 139.109 | C6H5NO3 | DrugBank | [980](https://pubchem.ncbi.nlm.nih.gov/compound/980) | Gow_2000, TenBrook_2006 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="sheep" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'K(m)' 255 microM…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Gow_2000_reference](drugs/drug_p_nitrophenol/PNitrophenol_Gow2000_reference.md) | — | 1-compartment (no model) | 2 | Gow PJ et al., Conjugation of para-nitrophenol by the…, Journal of pharmaceutical s… (2000) | [10.1002/(SICI)1520-6017(200001)89:1&lt;36::AID-JPS4&gt;3.0.CO;2-9](https://doi.org/10.1002/(SICI)1520-6017(200001)89:1&lt;36::AID-JPS4&gt;3.0.CO;2-9) |
| <span class="pk-rf" hidden data-species="fish" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'conditional upta…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [TenBrook_2006_reference](drugs/drug_p_nitrophenol/PNitrophenol_TenBrook2006_reference.md) | — | 1-compartment (no model) | 2 | TenBrook PL et al., Toxicokinetics and biotransformation of…, Ecotoxicology and environme… (2006) | [10.1016/j.ecoenv.2005.04.006](https://doi.org/10.1016/j.ecoenv.2005.04.006) |
| <span class="pk-rf" hidden data-species="other animal" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [TenBrook_2003_reference](drugs/drug_p_nitrophenol/PNitrophenol_TenBrook2003_reference.md) | — | 1-compartment (no model) | 0 | TenBrook PL et al., Toxicokinetics and biotransformation of…, Aquatic toxicology (Amsterd… (2003) | [10.1016/s0166-445x(02)00103-0](https://doi.org/10.1016/s0166-445x(02)00103-0) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Madhavi_1995_growth_yield_inhibition](drugs/drug_p_nitrophenol/pd_Madhavi_1995_growth_yield_inhibition.md) | growth yield inhibition ← p-nitrophenol · direct linear effect | — | Madhavi DR et al., Effective concentrations of nitrophenol…, Ecotoxicology and environme… (1995) | [10.1006/eesa.1995.1104](https://doi.org/10.1006/eesa.1995.1104) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 07:50 | 25:22 | 2/1/0 | 1/0/0 | 0/0/0 | 1,340,170/51,322 | einfracz / qwen4.0-35b | 34 | 7/27 | 34/0 | 0 |

## Coverage

- **PubMed hits:** 235 matched, 161 returned
- **screened:** 38  ·  **relevant:** 5
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gao_1997.pdf` | Gao Q et al., Research on the estimate of safety and…, Chinese medical sciences jo… (1997) | popPK | 7 |  | [11243096](https://pubmed.ncbi.nlm.nih.gov/11243096) | The paper describes a PBPK model for p-nitrophenol in rats and humans, but no numeric parameter values (CL, V, Q, ka, etc.) are present in the provided evidence. |
| `TenBrook_2006.pdf` | TenBrook PL et al., Toxicokinetics and biotransformation of…, Ecotoxicology and environme… (2006) | popPK | 7 | [10.1016/j.ecoenv.2005.04.006](https://doi.org/10.1016/j.ecoenv.2005.04.006) | [15949845](https://pubmed.ncbi.nlm.nih.gov/15949845) | Quantitative toxicokinetic parameters (absorption rate constant, conditional uptake clearance, elimination rate constant) for p-nitrophenol are reported numerically in the evidence. |
| `Gow_2000.pdf` | Gow PJ et al., Conjugation of para-nitrophenol by the…, Journal of pharmaceutical s… (2000) | popPK | 6 | [10.1002/(SICI)1520-6017(200001)89:1&lt;36::AID-JPS4&gt;3.0.CO;2-9](https://doi.org/10.1002/(SICI)1520-6017(200001)89:1<36::AID-JPS4>3.0.CO;2-9) | [10664536](https://pubmed.ncbi.nlm.nih.gov/10664536) | The study reports quantitative metabolic/clearance parameters (Km, Vmax, intrinsic hepatic clearance, extraction ratio) for p-nitrophenol in an isolated perfused sheep liver, but these are hepatic metabolic parameters rather than full compartmental PK parameters. |
| `Ring_1996.pdf` | Ring JA et al., Conjugation of para-nitrophenol by isol…, Drug metabolism and disposi… (1996) | popPK | 6 |  | [8971145](https://pubmed.ncbi.nlm.nih.gov/8971145) | Reports quantitative Michaelis-Menten PK parameters (KM, Vmax, intrinsic clearance) for p-nitrophenol elimination in isolated perfused fetal sheep liver; values are present in the abstract text. |
| `TenBrook_2003.pdf` | TenBrook PL et al., Toxicokinetics and biotransformation of…, Aquatic toxicology (Amsterd… (2003) | popPK | 6 | [10.1016/s0166-445x(02)00103-0](https://doi.org/10.1016/s0166-445x(02)00103-0) | [12595172](https://pubmed.ncbi.nlm.nih.gov/12595172) | Quantitative toxicokinetic parameters (absorption rate constant, uptake clearance, elimination rate constant) for p-nitrophenol are reported in a marine invertebrate, but the model is simplistic and parameters are not standard PK disposition terms. |
| `Abu-Qare_2000_2.pdf` | Abu-Qare AW et al., Placental transfer and pharmacokinetics…, Archives of toxicology (2000) | popPK | 5 | [10.1007/s002040000133](https://doi.org/10.1007/s002040000133) | [11043494](https://pubmed.ncbi.nlm.nih.gov/11043494) | The study reports p-nitrophenol PK in rats with half-lives (34.65 h maternal, 69.30 h fetal) and peak concentrations, but no formal compartmental model parameters (CL, V, Q) are provided in the extracted text; full concentration-time data may reside in figures not included. |
| `Gosselin_2004.pdf` | Gosselin NH et al., Toxicokinetic modeling of parathion and…, Toxicology mechanisms and m… (2004) | popPK | 5 | [10.1080/15376520490446392](https://doi.org/10.1080/15376520490446392) | [20021078](https://pubmed.ncbi.nlm.nih.gov/20021078) | p-NP is a metabolite of parathion with a kinetic model, but only one numeric value (absorption rate 0.085 h⁻¹ for parathion) is given; full parameter values are likely in the paper body/tables not included in the evidence. |
| `Miyamoto_2013.pdf` | Miyamoto H et al., Evaluation for effect of hypothermia on…, The Journal of pharmacy and… (2013) | popPK | 5 | [10.1111/jphp.12130](https://doi.org/10.1111/jphp.12130) | [24028621](https://pubmed.ncbi.nlm.nih.gov/24028621) | The study reports PK parameters (Km, Vmax, hepatic extraction ratio, plasma concentration profiles) for 4-nitrophenol in rats, but no numeric parameter values are present in the provided evidence — they likely reside in tables/figures not included. |
| `Ng_2000.pdf` | Ng CY et al., Right heart failure impairs hepatic eli…, The Journal of pharmacology… (2000) | popPK | 5 |  | [11046125](https://pubmed.ncbi.nlm.nih.gov/11046125) | Hepatic clearance of p-nitrophenol is reported numerically (0.80±0.23 vs 1.28±0.26 ml/min/g liver) in isolated perfused rat livers, but this is an ex vivo organ-perfusion mechanistic study, not a full PK or population-PK model. |

<sub>queue written 2026-12-17 07:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abu-Qare_2000 | irrelevant | 1 | 0 | p-nitrophenol is merely a trace metabolite of methyl parathion detected at a single maximum concentration (21 ng/g) in liver; no PK disposition parameters (CL, V, Q, ka) are reported for p-nitrophenol as a subject drug. |
| popPK | Abu-Qare_2000_2 | relevant | 5 | 4 | The study reports p-nitrophenol PK in rats with half-lives (34.65 h maternal, 69.30 h fetal) and peak concentrations, but no formal compartmental model parameters (CL, V, Q) are provided in the extracted text; full concentration-time data may reside in figures not included. |
| popPK | Ahmed_2020 | irrelevant | 0 | 0 | This paper studies cyclophosphamide (CPA) pharmacokinetics, not p-nitrophenol; p-nitrophenol is not mentioned anywhere in the study. |
| popPK | Aissani_2018 | irrelevant | 0 | 0 | This is a nematicidal activity study on Meloidogyne incognita, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for p-nitrophenol. |
| popPK | Alcorn_2007 | irrelevant | 1 | 0 | p-nitrophenol is used only as a probe substrate for CYP1A2 activity in rat liver microsomes; no PK disposition parameters (CL, V, etc.) are reported for p-nitrophenol itself. |
| popPK | Ankrah_2003 | irrelevant | 0 | 0 | p-nitrophenol is used only as a CYP2E1 probe substrate to assess enzyme activity changes; no pharmacokinetic parameters for p-nitrophenol are reported. |
| popPK | Ariefta_2026 | irrelevant | 0 | 0 | This paper studies novel quinoline derivatives as antimalarials; p_nitrophenol is not the subject drug and no PK parameters for it are reported. |
| popPK | Azizi_2013 | irrelevant | 1 | 0 | p-nitrophenol is used only as a probe substrate for UGT enzyme activity assays; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for p-nitrophenol. |
| popPK | Benoit-Biancamano_2009 | irrelevant | 0 | 0 | The study is about deferiprone glucuronidation by UGT enzymes; p_nitrophenol (4-nitrophenol) is only used as a probe substrate for UGT1A6 activity, not as the subject drug, and no PK parameters for it are reported. |
| popPK | Bista_2008 | irrelevant | 1 | 0 | p-nitrophenol is only mentioned as a marker substrate for CYP2E1 activity in hepatic microsomes; the PK study is about chlorzoxazone, not p-nitrophenol. |
| popPK | Carvalho_2009 | irrelevant | 1 | 0 | p-nitrophenol is used only as a probe substrate for CYP2E1 activity in liver microsomes; no PK disposition parameters for p-nitrophenol are reported. |
| popPK | Castelli_2025 | irrelevant | 0 | 0 | This paper studies anti-aging effects of saffron extract in an in vitro neural senescence model; p-nitrophenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Chaudhary_1993 | irrelevant | 1 | 0 | p-nitrophenol is only used as a probe substrate for UDPGT enzyme activity in vitro; the PK study is on acetaminophen, not p-nitrophenol, and no quantitative disposition parameters for p-nitrophenol are reported. |
| popPK | Choo_1999 | relevant | 4 | 5 | p-nitrophenol is the probe/indicator drug used to measure hepatic sulphation and glucuronidation capacity in an isolated perfused rat liver; clearance values are reported but this is an in vitro/in situ metabolic probe study, not a PK study of p-nitrophenol as the subject drug. |
| popPK | De_2002 | irrelevant | 1 | 0 | 4-nitrophenol is used only as an in-vitro substrate/probe for measuring SULT1A1 enzyme activity; no pharmacokinetic disposition parameters for p_nitrophenol as a drug are reported. |
| popPK | Desjardins_1995 | irrelevant | 0 | 0 | p-nitrophenol is only mentioned as a substrate for a CYP2E1 enzyme activity assay; the PK parameters reported are for oligodeoxynucleotides, not p-nitrophenol. |
| popPK | Dimova_1994 | irrelevant | 1 | 0 | p-nitrophenol is only mentioned as a glucuronidation probe substrate; the PK study is on acetaminophen, not p-nitrophenol. |
| popPK | Draveny_2025 | irrelevant | 0 | 0 | This paper studies ciprofloxacin and a copper-ciprofloxacin complex in E. coli bacteria using X-ray fluorescence imaging; p_nitrophenol is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Draveny_2026 | irrelevant | 0 | 0 | This paper studies NV716 as an antibiotic adjuvant against P. aeruginosa; p-nitrophenol is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Drew_1984 | irrelevant | 1 | 0 | p-nitrophenol is only mentioned as a substrate for glucuronyl transferase activity; no pharmacokinetic disposition parameters are reported for it. |
| popPK | Eagling_1994 | irrelevant | 0 | 0 | p-nitrophenol is only mentioned as a CYP2E substrate probe in a study about zidovudine metabolism; no PK parameters for p-nitrophenol are reported. |
| popPK | Eshun_2024 | irrelevant | 0 | 0 | This paper is about quercetin-derived platinum nanoparticles for catalytic and antimicrobial applications; 4-nitrophenol is only a model substrate for testing catalytic activity, not a pharmacokinetic study. |
| popPK | Eyer_2003 | irrelevant | 1 | 1 | p-nitrophenol is only mentioned as a urinary metabolite/biomarker of parathion exposure; no PK parameters are reported for p-nitrophenol itself. |
| popPK | Fan_2011 | irrelevant | 0 | 0 | p_nitrophenol is only used as an internal standard for an HPLC method measuring mangiferin; no PK parameters for p_nitrophenol are reported. |
| popPK | Feng_2020 | irrelevant | 0 | 0 | This is an environmental chemistry study on biochar-mediated degradation of p-nitrophenol, not a pharmacokinetic study in any organism; no PK disposition parameters are reported. |
| popPK | Galinsky_1990 | irrelevant | 1 | 0 | p-nitrophenol is only a substrate for measuring in vitro sulfotransferase enzyme activity; no PK disposition parameters for p-nitrophenol are reported. |
| popPK | Galinsky_1992 | irrelevant | 1 | 0 | p-nitrophenol is used only as a probe substrate for measuring UDP-glucuronosyltransferase and sulfotransferase activities; the study focuses on acetaminophen metabolism, not PK of p-nitrophenol itself. |
| popPK | Gao_1997 | relevant | 7 | 1 | The paper describes a PBPK model for p-nitrophenol in rats and humans, but no numeric parameter values (CL, V, Q, ka, etc.) are present in the provided evidence. |
| popPK | Gates_1999 | irrelevant | 0 | 0 | p_nitrophenol is only mentioned as a CYP2E1 probe inhibitor in a study of theobromine metabolism; no PK parameters for p_nitrophenol are reported. |
| popPK | Ghonia_2026 | irrelevant | 0 | 0 | This paper is about synthesis and anticancer evaluation of novel isoxazol-triazole conjugates against MCF-7 breast cancer cells; p-nitrophenol is not studied and no pharmacokinetic parameters for it are reported. |
| popPK | Gosselin_2004 | relevant | 5 | 3 | p-NP is a metabolite of parathion with a kinetic model, but only one numeric value (absorption rate 0.085 h⁻¹ for parathion) is given; full parameter values are likely in the paper body/tables not included in the evidence. |
| popPK | Gotardo_2011 | irrelevant | 1 | 0 | p-nitrophenol is only used as a substrate/probe for CYP2E1 enzyme activity measurement; the pharmacokinetic study is about praziquantel, not p-nitrophenol. |
| popPK | Griffeth_1985 | irrelevant | 1 | 0 | p-nitrophenol is used only as an in-vitro microsomal substrate probe for UDP-glucuronyltransferase activity; no quantitative PK parameters for p-nitrophenol are reported. |
| popPK | Gungor_2011 | irrelevant | 0 | 0 | p-nitrophenol is merely a reaction product in a PON1 enzyme activity assay; no pharmacokinetic parameters are reported for it. |
| popPK | Hacker_1984 | irrelevant | 0 | 0 | p-nitrophenol is merely the chromogenic product of p-nitrophenylphosphate in an ELISA assay for vinblastine; no PK parameters for p-nitrophenol as a drug are reported. |
| popPK | Hansel_1996 | irrelevant | 2 | 1 | This is a computer simulation/mechanistic study of hepatic conjugation-deconjugation cycling using pNP as a model compound; no quantitative PK disposition parameters (CL, V, ka, half-life) are reported for pNP itself, only extraction ratios and kinetic parameters from simulations. |
| popPK | Hartman_2015 | irrelevant | 1 | 0 | This is an in vitro enzyme kinetics study of CYP2E1 subcellular localization using 4-nitrophenol as a probe substrate; no whole-organism pharmacokinetic disposition parameters (CL, V, Q, ka) are reported for p-nitrophenol. |
| popPK | Higaki_2003 | irrelevant | 3 | 1 | This is an isolated perfused rat liver mechanistic study of metabolite (sulfate/glucuronide) elimination pathways, not a PK study reporting quantitative disposition parameters for p-nitrophenol itself; no numeric parameter values are present in the evidence. |
| popPK | Hooft_2021 | irrelevant | 0 | 0 | p-Nitrophenol is used only as a probe substrate for measuring UDP-glucuronosyltransferase enzyme activity in fish liver microsomes (in vitro); no in vivo pharmacokinetic disposition parameters are reported. |
| popPK | Hwang_1996 | irrelevant | 0 | 0 | p-nitrophenol is used only as a substrate/probe to monitor CYP2E1 activity; the study reports enzyme kinetics of trichloroethylene, not PK parameters of p-nitrophenol. |
| popPK | Islam_2025 | irrelevant | 0 | 0 | This paper is about a wearable lithium sensor for mental health monitoring; p_nitrophenol is not mentioned or studied at all. |
| popPK | Jesudason_2026 | irrelevant | 0 | 0 | This paper is about SHIP1 inhibitor ligands for Alzheimer's disease; p-nitrophenol is not studied and no PK parameters for it are reported. |
| popPK | Johnson_1993 | irrelevant | 1 | 0 | p-Nitrophenol is used only as a probe substrate for measuring glucuronidation enzyme activity, not as the dosed drug with PK parameters reported. |
| popPK | Joun_2025 | irrelevant | 0 | 0 | This paper is about PRDM9 and drug-tolerant persister cells in glioblastoma; p-nitrophenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Kayukova_2026 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper on novel benzimidazole-amidoxime derivatives with in vitro antimicrobial and antidiabetic screening; p-nitrophenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Kemper_1998 | irrelevant | 0 | 0 | p-nitrophenol is only mentioned as a marker substrate for CYP2E1 (p-nitrophenol hydroxylase activity); the study is about 3-butene-1,2-diol metabolism, not p-nitrophenol PK. |
| popPK | Khalil_2020 | irrelevant | 0 | 0 | This paper is a population PK study of tapentadol in pediatric patients; p-nitrophenol is not the study drug and does not appear anywhere in the evidence. |
| popPK | Kharasch_1993 | irrelevant | 0 | 0 | p-nitrophenol is used only as a probe substrate for CYP2E1 activity; the study concerns volatile anesthetic defluorination, not p-nitrophenol pharmacokinetics. |
| popPK | Kharkova_2020 | irrelevant | 0 | 0 | p-nitrophenol is only tested as a toxicant in a microbial biosensor; no pharmacokinetic parameters are reported. |
| popPK | Khatun_2024 | irrelevant | 0 | 0 | This paper is about green synthesis of silver nanoparticles; p-nitrophenol is only mentioned as a target chemical for catalytic degradation, with no pharmacokinetic study or disposition parameters. |
| popPK | Kitazawa_2000 | irrelevant | 0 | 0 | p-nitrophenol is mentioned only as "p-nitrophenol sulphate," a co-administered inhibitor in a transport study of oestrone-3-sulphate; no PK parameters for p-nitrophenol are reported. |
| popPK | Koster_1982 | irrelevant | 0 | 0 | The drug studied is 2,6-dichloro-4-nitrophenol (DCNP), not p-nitrophenol; p-nitrophenol is not the subject drug in this paper. |
| popPK | Koster_1982_2 | irrelevant | 0 | 0 | p_nitrophenol is not the subject drug; 2,6-dichloro-4-nitrophenol is used only as a sulfation inhibitor in a study of harmol kinetics, and no PK parameters for p_nitrophenol are reported. |
| popPK | Krishnaswamy_2005 | irrelevant | 1 | 0 | This is an in-vitro enzyme kinetics/pharmacogenetics study of UGT1A6 polymorphisms; 4-nitrophenol is merely used as one of several probe substrates, and no population-PK or disposition parameters for p-nitrophenol are reported. |
| popPK | Leghait_2009 | irrelevant | 0 | 0 | p-nitrophenol is only mentioned as a substrate for UDP-glucuronosyltransferase enzyme activity assay; no PK parameters for p-nitrophenol are reported. |
| popPK | Levens_2026 | irrelevant | 0 | 0 | This paper studies tacrolimus pharmacokinetics in kidney transplant recipients; p-nitrophenol is not mentioned or studied anywhere in the paper. |
| popPK | Li_2025 | irrelevant | 0 | 0 | This is an environmental epidemiology study measuring urinary insecticide metabolite concentrations and their associations with oxidative stress biomarkers; p-nitrophenol is merely a urinary biomarker of pesticide exposure, not a drug studied for pharmacokinetic parameters. |
| popPK | Longo_2000 | irrelevant | 0 | 0 | p-nitrophenol is used only as a substrate/probe for CYP2E1 enzyme activity in rat nasal mucosa; no pharmacokinetic disposition parameters are reported. |
| popPK | Löffler_2025 | irrelevant | 0 | 0 | This is a perspective article on in silico tools for predicting environmental transformation products and ecotoxicology; it contains no pharmacokinetic parameters for p-nitrophenol or any drug. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | This paper is about valproic acid (VPA) pharmacokinetics, not p-nitrophenol; p-nitrophenol is not studied or mentioned as the subject drug. |
| popPK | Machida_1982 | relevant | 4 | 2 | The study reports PK parameters (hepatic extraction ratio, metabolic clearance, AUC) for p-nitrophenol in rats, but no explicit numeric values for CL, V, or ka are present in the provided evidence text. |
| popPK | Machová_2024 | irrelevant | 0 | 0 | This paper is about upconverting nanoparticles (NaYF4:Yb,Er) for bioapplications and has nothing to do with p-nitrophenol pharmacokinetics. |
| popPK | Madhavi_1995 | irrelevant | 0 | 0 | This is an ecotoxicology study measuring growth inhibition EC50 values in microalgae and cyanobacteria, not a pharmacokinetic study reporting disposition parameters for p-nitrophenol. |
| popPK | Makhaeva_2025 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on ferrocene derivatives for Alzheimer's disease; p_nitrophenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Manning_1991 | irrelevant | 1 | 0 | p-nitrophenol is only used as a probe substrate for UDP-glucuronosyltransferase activity in vitro; the study's PK focus is acetaminophen, not p-nitrophenol. |
| popPK | Mavier_1983 | irrelevant | 1 | 0 | p-nitrophenol is only used as a substrate to measure UDP-glucuronosyltransferase enzyme activity in vitro; no pharmacokinetic disposition parameters are reported for it. |
| popPK | Mendozza_2020 | irrelevant | 0 | 0 | p-nitrophenol is merely the product of an enzymatic reaction in a lipid mesophase study; no pharmacokinetic disposition parameters are reported. |
| popPK | Miyamoto_2013 | relevant | 5 | 2 | The study reports PK parameters (Km, Vmax, hepatic extraction ratio, plasma concentration profiles) for 4-nitrophenol in rats, but no numeric parameter values are present in the provided evidence — they likely reside in tables/figures not included. |
| popPK | Mizuma_1982 | irrelevant | 0 | 0 | The extracted evidence contains only GROBID software metadata with no actual paper content, no pharmacokinetic data, and no mention of p-nitrophenol parameters. |
| popPK | Mizuma_1993 | irrelevant | 1 | 0 | This is an in-vitro everted sac intestinal absorption study of p-nitrophenol glycoside prodrugs; no systemic pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for p-nitrophenol are reported. |
| popPK | Mizuma_1998 | irrelevant | 1 | 0 | This is an in-vitro/intestinal absorption study of p-nitrophenol conjugates (probes/markers for SGLT1 transport), not a pharmacokinetic disposition study reporting CL, V, Q, ka, or compartmental model parameters for p-nitrophenol as a drug. |
| popPK | Mizuma_1998_2 | irrelevant | 1 | 0 | p-Nitrophenol is merely a leaving group/detector in intestinal transport studies of p-nitrophenyl conjugates; no PK disposition parameters for p-nitrophenol as a drug are reported. |
| popPK | Mizuma_1998_3 | irrelevant | 2 | 1 | This is an in vitro/in situ intestinal absorption and glucuronidation study; p-nitrophenol is one of three probe substrates and no systemic PK disposition parameters (CL, V, Q, ka, half-life) are reported for it. |
| popPK | Mizuma_2005 | irrelevant | 0 | 0 | This is an in-vitro enzymology study of glycosidase activity on p-nitrophenol conjugates in Caco-2 cells; no pharmacokinetic disposition parameters (CL, V, Q, ka) for p-nitrophenol as a drug are reported. |
| popPK | Morrison_1986 | irrelevant | 3 | 1 | This is a mechanistic/metabolic study of 4-nitrophenol conjugation kinetics (Michaelis-Menten parameters like Vmax, Km) in isolated perfused livers and microsomes, not a whole-body pharmacokinetic disposition study with CL, V, Q, ka parameters; no numeric PK values are present in the provided evidence. |
| popPK | Mota_2010 | irrelevant | 1 | 0 | p-nitrophenol is merely a metabolite measured in a microsomal incubation study of parathion metabolism; no quantitative PK parameters (CL, V, Q, ka) are reported for p-nitrophenol. |
| popPK | Mulder_1986 | irrelevant | 1 | 0 | This is a review/discussion of sulfation kinetics in the rat; p_nitrophenol is not the subject drug and no quantitative PK parameters are reported. |
| popPK | Nadai_2001 | irrelevant | 2 | 1 | p-nitrophenol is only mentioned as an in vitro substrate for glucuronidation activity; the PK study focuses on sparfloxacin and p-nitrophenyl glucuronide, not p-nitrophenol itself, and no numeric PK parameter values are provided in the evidence. |
| popPK | Nardella_2025 | irrelevant | 0 | 0 | This paper is about a kinase inhibitor targeting Plasmodium falciparum PK6 and hemozoin formation; p_nitrophenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Narimatsu_2001 | irrelevant | 0 | 0 | The paper studies sulfation of 4-hydroxypropranolol (a different drug), not p-nitrophenol; p-nitrophenol is not the subject drug and no PK disposition parameters are reported. |
| popPK | Nielsen_1991 | irrelevant | 1 | 0 | p-nitrophenol is merely a trace urinary metabolite (1% of dose) of parathion; no PK parameters are reported for p-nitrophenol itself. |
| popPK | Noh_2015 | irrelevant | 0 | 0 | p-Nitrophenol is used only as a substrate in an in vitro CYP2E1 activity assay (PNPH); the study reports pharmacokinetics of caffeine and its metabolites, not p-nitrophenol disposition parameters. |
| popPK | Ortaakarsu_2025 | irrelevant | 0 | 0 | This is an in vitro/in silico study of Cardaria draba plant extract for enzyme inhibition and cytotoxicity; p-nitrophenol is not the study drug (only "p-nitrophenyl" appears as part of a substrate name, PNPG, in the α-glucosidase assay). |
| popPK | Pacifici_1998 | irrelevant | 0 | 0 | This is an in vitro study of ritodrine sulphation in human liver and duodenal mucosa; 4-nitrophenol is only used as a probe substrate for correlation, not as the subject drug with PK parameters. |
| popPK | Pejaver_1985 | irrelevant | 0 | 0 | This is an in vitro chemistry study on the hydrolysis of p-nitrophenyl acetate in liposomal suspensions, not a pharmacokinetic study of p-nitrophenol as a drug; no disposition parameters are reported. |
| popPK | Pershing_2006 | irrelevant | 1 | 0 | The drug studied is 2,6-di-tert-butyl-4-nitrophenol (DBNP), a different compound from p-nitrophenol; this is a topical skin penetration study, not a systemic PK study of p-nitrophenol. |
| popPK | Peters_1989 | irrelevant | 0 | 0 | This is an in-vitro enzyme distribution study measuring UDP-glucuronosyltransferase activity using 4-nitrophenol as a substrate probe, not a pharmacokinetic study of p-nitrophenol disposition. |
| popPK | Pillai_1994 | irrelevant | 1 | 0 | p-nitrophenol is merely a metabolite of p-nitroanisole (the probe substrate), not the dosed drug; the study focuses on pulmonary metabolism of xenobiotics in fibrotic lungs, not PK of p-nitrophenol itself. |
| popPK | Popowska_2026 | irrelevant | 0 | 0 | This paper studies phenolic compounds from Quercus acorns (enzyme inhibition, antioxidant activity, molecular docking); p-nitrophenol is not the subject drug and no pharmacokinetic disposition parameters are reported. |
| popPK | Qiao_1995 | irrelevant | 3 | 1 | p-nitrophenol is only a metabolite of parathion (the dosed drug); no quantitative PK parameters for p-nitrophenol as the subject drug are reported in the evidence. |
| popPK | Raftogianis_1995 | irrelevant | 1 | 0 | p-nitrophenol is only used as a substrate/probe for measuring enzyme activities (sulfotransferase, UDP-glucuronosyltransferase) in vitro; the PK study is on acetaminophen, not p-nitrophenol. |
| popPK | Raftogianis_1996 | irrelevant | 1 | 0 | p-nitrophenol is used only as an acceptor aglycone in in vitro enzyme activity assays; the dosed drug is acetaminophen, and no PK disposition parameters for p-nitrophenol are reported. |
| popPK | Rani_2020 | irrelevant | 0 | 0 | This is a green chemistry/nanoparticle catalysis paper about silver nanoparticle synthesis and pollutant degradation; 4-nitrophenol is merely a model substrate for catalytic reduction, not a pharmacokinetic study. |
| popPK | Rani_2022 | irrelevant | 0 | 0 | This is a materials science/nanotechnology paper about silver nanoparticle synthesis; 4-nitrophenol is merely a model substrate for catalytic degradation, not a pharmacokinetic study. |
| popPK | Rao_1976 | irrelevant | 0 | 0 | This is an in-vitro enzyme kinetics study of estrone glucuronyltransferase from pig kidney; p-nitrophenol is mentioned only as a non-inhibitor compound, not as a subject drug with PK parameters. |
| popPK | Rauf_2025 | irrelevant | 0 | 0 | p-nitrophenol is merely a detection product in a β-glucuronidase enzyme assay; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Rockich_1999 | irrelevant | 1 | 0 | p-nitrophenol is only mentioned as a CYP2E1 probe substrate for in vitro activity correlation; the PK study is about chlorzoxazone, not p-nitrophenol. |
| popPK | Sakuma-Sawada_1997 | irrelevant | 1 | 0 | This is an in vitro/mechanistic study of hepatic uptake of p-nitrophenol sulfate (a metabolite conjugate) by isolated hepatocytes, not a pharmacokinetic disposition study reporting quantitative PK parameters (CL, V, Q, ka) for p-nitrophenol. |
| popPK | Salleh_2017 | irrelevant | 1 | 0 | p-NP is used only as a probe substrate in an in vitro UGT inhibition study; no PK disposition parameters for p-nitrophenol are reported. |
| popPK | Scow_1986 | irrelevant | 1 | 0 | This is a soil microbiology/mineralization kinetics study, not a pharmacokinetic study; p-nitrophenol is one of several environmental chemicals studied for mineralization in soil, and no PK disposition parameters (CL, V, etc.) are reported. |
| popPK | Shen_2018 | irrelevant | 0 | 0 | p_nitrophenol appears only as a detection product in a β-glucosidase enzyme activity assay; the study is about ginsenoside Rb1 pharmacokinetics, not p_nitrophenol. |
| popPK | Shiratani_2008 | irrelevant | 2 | 1 | This is an in-vitro microsomal enzyme kinetics study measuring UGT activity with 4-NP as a probe substrate; no in-vivo disposition parameters or compartmental PK model for p-nitrophenol are reported, and no numeric values are provided in the evidence. |
| popPK | Souhaili-el_1988 | irrelevant | 1 | 0 | p-nitrophenol is only mentioned as a substrate for UDP-glucuronosyltransferase activity assays; no PK parameters for p-nitrophenol are reported. |
| popPK | Stevanoska_2026 | irrelevant | 0 | 0 | The study concerns isoxanthohumol (iXN) and 8-prenylnaringenin (8-PN) from hops; p-nitrophenol appears only as 4-nitrophenyl phosphate, a substrate in an alkaline phosphatase assay, not as a studied drug. |
| popPK | Su_2004 | irrelevant | 0 | 0 | p-nitrophenol appears only as a detection product (p-nitrophenol phosphate hydrolysis assay) for phosphatase activity of Na+/K+-ATPase mutants; no pharmacokinetic study of p-nitrophenol as a drug. |
| popPK | Sultan_2025 | irrelevant | 0 | 0 | This paper concerns synthesis and in vitro/in silico evaluation of crown ether-functionalized fusidic acid derivatives; p-nitrophenol is not studied and no pharmacokinetic disposition parameters are reported. |
| popPK | Teixeira-da-Silva_2022 | irrelevant | 0 | 0 | This paper is about valproic acid (VPA) population pharmacokinetics, not p-nitrophenol; p-nitrophenol is not mentioned anywhere in the study. |
| popPK | Tessier_2018 | irrelevant | 1 | 0 | The drug studied is 3-trifluoromethyl-4-nitrophenol (TFM), a different compound from p-nitrophenol; no quantitative PK parameters for p-nitrophenol are reported. |
| popPK | Uehara_2017 | irrelevant | 1 | 0 | This is an in-vitro enzyme characterization study using p-nitrophenol as a probe substrate for CYP2E1; no in-vivo pharmacokinetic disposition parameters are reported. |
| popPK | Valodia_2022 | irrelevant | 0 | 0 | This is a narrative review about phenytoin and smoking/smoke-free products; p_nitrophenol is not mentioned or studied anywhere in the paper. |
| popPK | Vrba_2026 | irrelevant | 0 | 0 | This is an in vitro study on flavonoid sulfation chemistry and biological activity; p-nitrophenol appears only as p-nitrophenyl sulfate (a sulfate donor reagent), not as a study drug, and no pharmacokinetic parameters are reported. |
| popPK | Waitman_2025 | irrelevant | 0 | 0 | This paper is about HDAC6/AKT2 inhibitor discovery for hematological cancers and has no connection to p-nitrophenol pharmacokinetics. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | p-nitrophenol is used only as a test toxicant for acute toxicity biosensor analysis (EC50 values), not as a drug with pharmacokinetic disposition parameters. |
| popPK | White_1982 | irrelevant | 0 | 0 | p-nitrophenol appears only as a component of a synthetic substrate (T-OC-alanyl-p-nitrophenol-ester) used in an enzymatic assay; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Wilkie_2019 | irrelevant | 0 | 0 | This is a review about TFM (3-trifluoromethyl-4-nitrophenol) and niclosamide as piscicides for sea lamprey control; p_nitrophenol is not the subject drug and no quantitative PK parameters are reported. |
| popPK | Yen_2025 | irrelevant | 0 | 0 | This is an epidemiological study of insecticide metabolite exposure and neurocognitive performance in Ecuadorian adolescents; p-nitrophenol (PNP) is measured only as a urinary exposure biomarker, with no pharmacokinetic parameters reported. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is about valproic acid (VPA) population pharmacokinetics in children with epilepsy; p-nitrophenol is not studied or mentioned anywhere in this work. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The study investigates pharmacokinetic interactions between SGLT2 inhibitors (empagliflozin, ertugliflozin, henagliflozin) and telmisartan in rats; p-nitrophenol is not studied or mentioned anywhere in the paper. |
| popPK | Zweers-Zeilmaker_1996 | irrelevant | 1 | 0 | p-nitrophenol is used only as an in-vitro probe substrate for CYP2E1 enzyme activity; no pharmacokinetic disposition parameters are reported for it. |
| popPK | de_1992 | irrelevant | 0 | 0 | This study concerns thyroxine (T4) glucuronidation and UDP-glucuronosyltransferase activity in rat liver; p-nitrophenol is mentioned only as a probe substrate to characterize UGT isoenzymes, not as the study drug, and no PK parameters for p-nitrophenol are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bp_nitrophenol%5D&amp;body=Drug%3A%20p_nitrophenol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_p_nitrophenol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-17 07:47 UTC</sub>
