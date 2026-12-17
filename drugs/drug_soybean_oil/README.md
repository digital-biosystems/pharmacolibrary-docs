<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Soybean oil&quot;}]"></div>

# Soybean oil

- **generic name:** Soybean oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09422](https://go.drugbank.com/drugs/DB09422) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Soybean_oil">Wikipedia</a></small></p>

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
| 2026-12-15 12:25 | 37:43 | 0/0/0 | 0/0/0 | 0/0/0 | 1,201,426/37,393 | einfracz / qwen3.8-27b | 32 | 13/19 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 415 matched, 209 returned
- **screened:** 31  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Brouwer_1993.pdf` | Brouwer CB et al., Different clearance of intravenously ad…, The American journal of cli… (1993) | popPK | 8 | [10.1093/ajcn/57.4.533](https://doi.org/10.1093/ajcn/57.4.533) | [8460608](https://pubmed.ncbi.nlm.nih.gov/8460608) | The study reports quantitative PK parameters (K1, K2) for soybean oil emulsions in humans, but the specific numeric values are not present in the provided abstract text. |
| `Hauss_1998.pdf` | Hauss DJ et al., Lipid-based delivery systems for improv…, Journal of pharmaceutical s… (1998) | pd | 5 | [10.1021/js970300n](https://doi.org/10.1021/js970300n) | [9519148](https://www.ncbi.nlm.nih.gov/pubmed/9519148) | metadata signals extractable PD data (IC50) |
| `Hwang_2019.pdf` | Hwang HS et al., Study on Antioxidant Activity of Amino…, Journal of food science (2019) | pd | 4 | [10.1111/1750-3841.14963](https://doi.org/10.1111/1750-3841.14963) | [31769515](https://www.ncbi.nlm.nih.gov/pubmed/31769515) | metadata signals extractable PD data (concentrationeffect) |
| `Matsuo_2025.pdf` | Matsuo Y et al., New quinolone alkaloids from Euodia Fru…, Fitoterapia (2025) | pd | 4 | [10.1016/j.fitote.2024.106322](https://doi.org/10.1016/j.fitote.2024.106322) | [39622443](https://www.ncbi.nlm.nih.gov/pubmed/39622443) | metadata signals extractable PD data (IC50) |
| `Nilsson_1984.pdf` | Nilsson A et al., Long-chain Acyl-CoA levels in liver fro…, Lipids (1984) | pd | 4 | [10.1007/BF02534796](https://doi.org/10.1007/BF02534796) | [6717250](https://www.ncbi.nlm.nih.gov/pubmed/6717250) | metadata signals extractable PD data (sigmoid) |
| `Sun_2004.pdf` | Sun J et al., Novel antioxidant peptides from ferment…, Journal of agricultural and… (2004) | pd | 4 | [10.1021/jf0495136](https://doi.org/10.1021/jf0495136) | [15479035](https://www.ncbi.nlm.nih.gov/pubmed/15479035) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 12:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Afshari_2017 | irrelevant | 0 | 0 | The paper is an in-vitro food chemistry study on the antioxidant activity of plant extracts in soybean oil, not a pharmacokinetic study of soybean oil as a drug. |
| popPK | Ahn_2026 | irrelevant | 0 | 0 | The paper describes a geometric framework for antifungal screening and does not involve soybean oil or pharmacokinetic parameters. |
| popPK | Al-Shayji_2007 | irrelevant | 0 | 0 | The study investigates VLDL kinetics using Intralipid (a fat emulsion) as a tracer, not soybean oil as the subject drug, and does not report PK parameters for soybean oil. |
| popPK | Al-Shayji_2012 | irrelevant | 0 | 0 | The study investigates the kinetics of Intralipid (a soybean oil emulsion) as a tracer to measure VLDL1 kinetics, but it does not report standard pharmacokinetic parameters (CL, V, ka) for soybean oil itself as the subject drug. |
| popPK | Alhadrami_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sinapic acid, not soybean oil, which is only mentioned as a candidate oil for the formulation. |
| popPK | Amusat_2026 | irrelevant | 0 | 0 | The paper is a review of lutein delivery systems and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Anderson_2025 | irrelevant | 0 | 0 | The paper is a review of propofol pharmacokinetics, and soybean oil is only mentioned as an excipient in the formulation, not as the subject drug. |
| popPK | Andrès_1994 | irrelevant | 0 | 0 | The paper describes a case report of amphotericin B administration in Intralipid (soybean oil) for treating aspergillosis, not a pharmacokinetic study of soybean oil itself. |
| popPK | Asmar_2010 | irrelevant | 0 | 0 | The study investigates the metabolic effects of GIP and Intralipid (a lipid emulsion) on glucose and lipid metabolism, not the pharmacokinetic parameters (CL, V, etc.) of soybean oil as a subject drug. |
| popPK | Ayestarán_1996 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amphotericin B, not soybean oil. |
| popPK | Azevedo_2019 | irrelevant | 0 | 0 | The study investigates the effect of hypertriglyceridemia and lipid clearance techniques on biochemistry assays in dogs, not the pharmacokinetics of soybean oil. |
| popPK | Back_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fenofibrate/fenofibric acid, not soybean oil, which is only mentioned as an ingredient in the test meals. |
| popPK | Baig_2026 | irrelevant | 0 | 0 | The paper is a systematic review of thyroid hormone disruption in rodents and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Barkat_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paclitaxel, with soybean oil serving only as a formulation excipient (liquid lipid) rather than the subject drug. |
| popPK | Barquist_1999 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of amphotericin B formulations and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Basile_1985 | irrelevant | 0 | 0 | The study investigates the effect of L-carnitine on lipid metabolism in rats and uses Intralipid (a fat emulsion) as a probe for clearance, but does not report pharmacokinetic parameters for soybean oil as the subject drug. |
| popPK | Bevilacqua_1990 | irrelevant | 0 | 0 | The study investigates substrate competition (Randle's cycle) using Intralipid (a triglyceride emulsion) as a metabolic probe, not the pharmacokinetics of soybean oil. |
| popPK | Bobowiec_1999 | irrelevant | 0 | 0 | The study investigates the effect of Intralipid (a lipid emulsion) on bile salt clearance in calves, but does not report pharmacokinetic parameters (CL, V, etc.) for soybean oil as the subject drug. |
| popPK | Boulter_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fenretinide and safingol, not soybean oil. |
| popPK | Bradbery_2018 | irrelevant | 0 | 0 | The study evaluates the effect of conjugated linoleic acid (CLA) on joint inflammation in horses, using soybean oil only as a dietary control/comparator, and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Brouwer_1993 | relevant | 8 | 2 | The study reports quantitative PK parameters (K1, K2) for soybean oil emulsions in humans, but the specific numeric values are not present in the provided abstract text. |
| popPK | Burckart_1983 | irrelevant | 0 | 0 | The study evaluates safflower oil emulsion, not soybean oil, and soybean oil is only mentioned as a previous comparator. |
| popPK | Caillot_1993 | irrelevant | 0 | 0 | The study evaluates the efficacy and tolerance of an amphotericin B lipid emulsion (using Intralipid as a vehicle) for treating candidaemia, and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Caillot_1994 | irrelevant | 0 | 0 | The study investigates the tolerance of amphotericin B in dextrose vs. Intralipid (fat emulsion) and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Cao_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the prodrug HTMPP and its metabolite HTMP, with soybean oil serving only as an excipient in the lipid emulsion formulation. |
| popPK | Carpentier_2000 | irrelevant | 0 | 0 | The study investigates the metabolic effects of Intralipid (soybean oil emulsion) on insulin secretion and clearance, not the pharmacokinetic disposition parameters (CL, V, ka) of soybean oil itself. |
| popPK | Carpentier_2005 | irrelevant | 0 | 0 | The study investigates the metabolic effects of insulin on nonesterified fatty acids (NEFA) and triglycerides in humans, not the pharmacokinetics of soybean oil as a drug. |
| popPK | Castro_2004 | irrelevant | 0 | 0 | The study investigates the effects of atorvastatin on triglyceride-rich lipoprotein clearance and does not report pharmacokinetic parameters for soybean oil. |
| PGx | Chang_2016 | not_relevant | 0 | 0 | The paper investigates the effects of bitter melon seed oil and PPARα genotype on lipid metabolism, not the pharmacokinetics or pharmacodynamics of soybean oil. |
| popPK | Chen_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Intralipid (a fat emulsion), not soybean oil, and does not report compartmental PK parameters for the target drug. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The study focuses on the in vitro anticancer activity of curcuminoids, using soybean oil only as an excipient in a microemulsion formulation, and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Chinaeke_2015 | irrelevant | 0 | 0 | The study focuses on the formulation and anti-malarial efficacy of artesunate-loaded microparticles where soybean oil is merely a lipid matrix component, not the subject drug for PK analysis. |
| PGx | Ciconello_2026 | not_relevant | 0 | 0 | The paper studies alternative splicing in pigs fed soybean oil, not the pharmacogenomics of soybean oil as a drug in humans. |
| popPK | Clark_2020 | irrelevant | 0 | 0 | The paper discusses the use of Intralipid (a lipid emulsion, often soybean oil-based) in animal models of pregnancy and IVF, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for soybean oil. |
| popPK | Clifton_2008 | irrelevant | 0 | 0 | The study investigates the effect of plant sterols (from soybean oil) on serum lipids and does not report pharmacokinetic parameters (CL, V, ka) for soybean oil itself. |
| popPK | Cocilova_2019 | irrelevant | 0 | 0 | The study focuses on the treatment of brevetoxin poisoning in turtles using Intralipid, and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Consalvi_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of givinostat (an HDAC inhibitor) in mdx mice, not soybean oil. |
| popPK | Cox_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not soybean oil. |
| popPK | Crook_2000 | irrelevant | 0 | 0 | The paper is a case report and review regarding lipid clearance issues in TPN patients, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for soybean oil. |
| popPK | Damgaard_2018 | irrelevant | 0 | 0 | The study investigates glucose homeostasis and clearance in mice fed soybean oil as a dietary component, not the pharmacokinetics of soybean oil itself. |
| PGx | Dror_2014 | not_relevant | 0 | 0 | The paper describes protein engineering of a lipase for biodiesel production, not a pharmacogenomic effect on the PK/PD of soybean oil in humans. |
| popPK | Dureau_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ropivacaine and levobupivacaine in the presence of Intralipid (a lipid emulsion), not soybean oil, and does not report PK parameters for soybean oil. |
| popPK | Dühlmeier_2003 | irrelevant | 0 | 0 | The study investigates lipid and glucose metabolism in Shetland ponies where soybean oil is used as a dietary fat source, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment of glycoalkaloids in food and does not contain any pharmacokinetic data for soybean oil. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a risk assessment of hexabromocyclododecanes (HBCDDs) in food and does not involve soybean oil or its pharmacokinetics. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment of N-nitrosamines in food and does not contain any pharmacokinetic data for soybean oil. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment of ergot alkaloids in animal feed and does not contain pharmacokinetic data for soybean oil. |
| popPK | EFSA_2024_2 | irrelevant | 0 | 0 | The paper is a risk assessment of polybrominated diphenyl ethers (PBDEs) in food and does not contain pharmacokinetic data for soybean oil. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a safety re-evaluation of sucralose, not a pharmacokinetic study of soybean oil. |
| popPK | Eaves_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of neurotensin (NTLI) in humans, not soybean oil (Intralipid is used only as a meal stimulus). |
| popPK | Fajdiga_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lipid emulsions on Jurkat cell mechanics and viability, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for soybean oil. |
| popPK | Farahnak_2019 | irrelevant | 0 | 0 | The study investigates the effects of DHA on body composition in rats, using soybean oil only as a dietary fat component in the control diet, and does not report any pharmacokinetic parameters for soybean oil. |
| popPK | Farahnak_2019_2 | irrelevant | 0 | 0 | The study investigates the effects of dietary DHA on bone mineral density in rats, with soybean oil serving only as a dietary fat component in the control diet, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ferguson_2007 | irrelevant | 0 | 0 | The study investigates the behavioral effects of 13-cis-retinoic acid (isotretinoin) in rats, using soybean oil only as the vehicle, and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Fox_1985 | irrelevant | 0 | 0 | The study investigates the metabolic relationship between hypertriglyceridemia and hyperuricemia using Intralipid (a fat emulsion) and dietary interventions, but does not report pharmacokinetic parameters for soybean oil. |
| popPK | Freire_2025 | irrelevant | 0 | 0 | The paper describes the formulation and in vitro antileishmanial activity of a phytol-loaded soybean oil nanoemulsion, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for soybean oil. |
| popPK | Fritsche_1997 | irrelevant | 0 | 0 | The study investigates the immunological effects of dietary soybean oil on Listeria infection in mice, not the pharmacokinetics of soybean oil as a drug. |
| popPK | Ganta_2008 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for chlorambucil, with soybean oil serving only as a formulation excipient (triglyceride core) rather than the subject drug. |
| popPK | Ganta_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chlorambucil, with soybean oil serving only as an excipient in the nanoemulsion formulation. |
| popPK | Geelen_2001 | irrelevant | 0 | 0 | The study investigates the effect of soybean oil feeding on lipoprotein lipase activity and lipid concentrations, not the pharmacokinetic disposition parameters (CL, V, etc.) of soybean oil itself. |
| popPK | Ghorbanizamani_2026 | irrelevant | 0 | 0 | The paper is a review of upconversion nanoparticles (UCNPs) and does not contain any pharmacokinetic data for soybean oil. |
| popPK | Gorain_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of olmesartan medoxomil, where soybean oil is used only as an excipient in the nanoemulsion formulation, not as the subject drug. |
| popPK | Gordon_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hexamethylmelamine (HMM) in rabbits, not soybean oil (Intralipid is the vehicle, not the subject drug). |
| popPK | Grant_1979 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enterokinase, not soybean oil. |
| popPK | Griffin_1979 | irrelevant | 2 | 0 | The study investigates the pharmacokinetics of Intralipid (a soybean oil emulsion) in neonates, but it focuses on lipid accumulation and lipoprotein composition rather than reporting standard quantitative PK parameters (CL, V, ka) for soybean oil itself, and no specific numeric PK values for the drug are provided in the text. |
| popPK | Griffin_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Intralipid (a lipid emulsion), not soybean oil specifically, and does not report parameters for soybean oil as the subject drug. |
| popPK | Guthrie_2018 | irrelevant | 0 | 0 | The study is an in vitro/in vivo mechanistic investigation of phytosterol-induced inflammation and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Hajri_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of HDL lipoproteins in rats, not soybean oil. |
| PGx | Harrison_2024 | not_relevant | 0 | 0 | The paper investigates the effect of soybean oil emulsions on CYP3A4 activity in liver organoids, but it does not report any pharmacogenomic effects (gene variants/genotypes) on the PK or PD of soybean oil. |
| popPK | Harvey_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clomipramine in rabbits, not soybean oil. |
| popPK | Hauss_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug ontazolast, using soybean oil only as a formulation vehicle/excipient, not as the subject drug. |
| popPK | Higashi_2023 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of soybean oil (lipid emulsion) on the hypnotic potency of propofol and thiamylal in mice, rather than the pharmacokinetic parameters of soybean oil itself. |
| popPK | Hwang_2019 | irrelevant | 0 | 0 | The study investigates the antioxidant activity of amino acids in soybean oil at frying temperatures, which is a food chemistry/mechanistic study, not a pharmacokinetic study of soybean oil as a drug. |
| popPK | Ishida_2004 | irrelevant | 0 | 0 | The study focuses on the biodistribution of probucol in emulsions where soybean oil is merely an excipient, not the subject drug. |
| popPK | Jang_2009 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the drug 2-(allylthio)pyrazine (2-AP), using soybean oil only as a carrier/lipid component, not as the subject drug. |
| PGx | Jearapong_2015 | not_relevant | 0 | 0 | The paper investigates the effect of a diet and supplement on CYP enzyme expression in mice, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of soybean oil. |
| popPK | Jenkins_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperonyl butoxide (PBO), not soybean oil, which is only used as a vehicle for the diet. |
| popPK | Johno_1982 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of valproic acid, not soybean oil. |
| popPK | Johny_2019 | irrelevant | 0 | 0 | The paper is a synthetic chemistry and in-vitro biological activity study (antioxidant, antimicrobial, cytotoxicity) of a phenolic lipid, with no pharmacokinetic data for soybean oil. |
| popPK | Karasulu_2007 | irrelevant | 0 | 0 | The study focuses on the in vitro antitumor activity of methotrexate microemulsions where soybean oil is merely an excipient, not the subject drug. |
| popPK | Karimzadegan_1979 | irrelevant | 0 | 0 | The study is a bioassay for carbohydrate bioavailability in rats where soybean oil is merely a dietary component, not the subject of pharmacokinetic analysis. |
| popPK | Karpe_1997 | irrelevant | 0 | 0 | The study investigates chylomicron turnover using retinyl palmitate as a tracer, not the pharmacokinetics of soybean oil. |
| popPK | Kasana_2008 | irrelevant | 0 | 0 | The paper is a microbiological study characterizing a lipase-producing bacterium, not a pharmacokinetic study of soybean oil. |
| popPK | Kemme_2001 | irrelevant | 0 | 0 | The study investigates the effect of Intralipid (soybean oil emulsion) on t-PA pharmacokinetics, not the pharmacokinetics of soybean oil itself. |
| popPK | Kersten_2009 | irrelevant | 0 | 0 | The paper studies the regulation of ANGPTL4 levels and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The study is an in-vitro physicochemical compatibility assessment of dexamethasone palmitate and local anesthetics, with no pharmacokinetic parameters reported for soybean oil (which is only listed as an excipient). |
| popPK | King_2015 | irrelevant | 0 | 0 | The study investigates lipid transport mechanisms in CCK knockout mice using butter fat and Liposyn III, not the pharmacokinetics of soybean oil. |
| popPK | Kittichaiworakul_2026 | irrelevant | 0 | 0 | The study investigates the metabolic and microbiome effects of Piper sarmentosum extract in rats, and soybean oil is only mentioned as a component of the high-fat diet, not as the subject drug for pharmacokinetic analysis. |
| popPK | Knibbe_1999 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for propofol, not soybean oil. |
| popPK | Knibbe_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not soybean oil. |
| popPK | Komai_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Intralipid (a triglyceride emulsion) in rats, not soybean oil specifically, and focuses on hepatic secretion and clearance rates rather than standard PK parameters for the drug soybean oil. |
| popPK | Ku_1997 | irrelevant | 0 | 0 | The study investigates the effects of a soybean oil diet on cardiac and renal function preservation in rats, not the pharmacokinetics of soybean oil as a drug. |
| popPK | Lamarche_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of HDL apo A-I in humans, not soybean oil. |
| popPK | Lamot_2019 | irrelevant | 0 | 0 | The study investigates growth performance and nutrient digestibility in broiler chickens, not the pharmacokinetics of soybean oil. |
| PGx | Leamy_2017 | not_relevant | 0 | 0 | The paper investigates the genetic basis of seed composition (fatty acids) in wild soybean plants, not the pharmacokinetics or pharmacodynamics of soybean oil in humans. |
| popPK | Levy_1997 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the food colorant bixin/norbixin, not the soybean oil vehicle. |
| popPK | Ley_2002 | irrelevant | 0 | 0 | The paper studies the antioxidant properties of 3,4-dihydroxymandelic acid (DHMA) and its effect on soybean oil oxidation in vitro, not the pharmacokinetics of soybean oil. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of CLA-PTX (a paclitaxel conjugate), not soybean oil, which is only used as a component in the formulation. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of aprepitant (APT) in a lipid emulsion formulation, where soybean oil is merely an excipient/comparator component, not the subject drug. |
| popPK | Liang_2018 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of imperatorin, with soybean oil serving only as an excipient in the lipid microsphere formulation. |
| popPK | Lindmark_1986 | irrelevant | 0 | 0 | The study focuses on thermic effect and substrate oxidation in cancer patients using Intralipid (soybean oil) as a nutrient source, not on the pharmacokinetic parameters (CL, V, etc.) of soybean oil as a drug. |
| popPK | Ling_2005 | irrelevant | 0 | 0 | The paper studies the antioxidant activity of procyanidins in a soybean oil system, not the pharmacokinetics of soybean oil. |
| popPK | Liu_2013 | irrelevant | 0 | 0 | The study investigates the effect of Intralipid (a lipid emulsion, not soybean oil specifically) on the pharmacokinetics of superparamagnetic iron-oxide particles, not the PK of soybean oil itself. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The study focuses on the delivery of 10-hydroxycamptothecin (HCPT) using soybean oil as a component of the carrier, not on the pharmacokinetics of soybean oil itself. |
| popPK | Lumaquin_2021 | irrelevant | 0 | 0 | The paper describes a lipid droplet reporter in zebrafish and does not study the pharmacokinetics of soybean oil. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | The study investigates the effects of glutamine and n-3 PUFA lipid emulsions on sepsis scores and bacterial clearance in rats, not the pharmacokinetics of soybean oil. |
| popPK | MacLaren_1997 | irrelevant | 0 | 0 | The paper discusses a pharmacodynamic interaction between warfarin and lipid emulsions (containing soybean oil) and does not report any pharmacokinetic parameters for soybean oil. |
| popPK | Macoon_2021 | irrelevant | 0 | 0 | The study focuses on the ophthalmic delivery and release kinetics of metformin and timolol from soybean oil-based oleogels, not the pharmacokinetics of soybean oil itself. |
| popPK | Mahedero_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Intralipid (a fat emulsion), not soybean oil, and the drug of interest is not the subject of the PK modeling. |
| PGx | Manzke_2018 | not_relevant | 0 | 0 | The paper studies the efficacy of energy supplementation (including soybean oil) on growth performance in pigs, not the pharmacokinetics or pharmacodynamics of soybean oil as a drug, nor does it report pharmacogenomic effects. |
| popPK | Matsuba_2019 | irrelevant | 0 | 0 | The study is a nutritional/feeding trial in cattle evaluating plant oils as energy sources, not a pharmacokinetic study of soybean oil. |
| popPK | Matsuo_2025 | irrelevant | 0 | 0 | The study focuses on the isolation and pharmacological activity (lipase inhibition, PPAR-gamma binding) of alkaloids from Euodia Fruit, with soybean oil used only as a vehicle in a mouse model, not as the subject drug for PK analysis. |
| popPK | Mayfield_1984 | irrelevant | 2 | 2 | The study measures the plasma clearance rate of Intralipid (a fat emulsion) in critically ill patients, but it is a clinical tolerance/creaming study rather than a compartmental population-PK study for soybean oil as a specific drug subject, and the values are simple clearance rates rather than full PK parameters. |
| popPK | Mirtallo_2010 | irrelevant | 0 | 0 | The paper is a review of intravenous fat emulsions (IVFEs) focusing on safety and adverse events, not a pharmacokinetic study of soybean oil as a subject drug with quantitative disposition parameters. |
| popPK | Morris_1998 | irrelevant | 0 | 0 | The study investigates the clearance of Intralipid (a mixture of soybean oil, egg yolk phospholipid, and glycerol) in neonates, but it does not report specific pharmacokinetic parameters (CL, V, etc.) for soybean oil as a distinct subject drug, nor does it provide extractable numeric PK values for soybean oil itself. |
| popPK | Naito_2000 | irrelevant | 0 | 0 | The study examines the effects of soybean oil on blood coagulation and erythrocyte osmolar tolerance, not its pharmacokinetic parameters. |
| popPK | Narala_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of iloperidone, with soybean oil serving only as an excipient in the lipid nanoemulsion formulation. |
| popPK | Ng_2016 | irrelevant | 0 | 0 | The study is a toxicology/pathophysiology investigation of parenteral nutrition-associated liver disease in pigs, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for soybean oil. |
| popPK | Nieto_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amphotericin B in dogs, not soybean oil. |
| popPK | Nilsson_1984 | irrelevant | 0 | 0 | The study investigates the biochemical effects of dietary soybean oil on acyl-CoA levels and peroxisomal beta-oxidation in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of soybean oil as a drug. |
| popPK | Nilsson_1994 | irrelevant | 0 | 0 | The study investigates the metabolism of chylomicron phosphatidylinositol in rats, not the pharmacokinetics of soybean oil. |
| popPK | Nomeir_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the anti-HIV agent NSC 615985 (UC84), not soybean oil. |
| popPK | Nordenström_1979 | irrelevant | 0 | 0 | The study investigates the immunological effects (leukocyte migration) of soybean oil emulsion, not its pharmacokinetic disposition parameters. |
| popPK | Nordenström_2006 | irrelevant | 0 | 0 | The study investigates Intralipid (soybean oil) and Structolipid as fat emulsions for a clamp technique, but does not report standard population pharmacokinetic parameters (CL, V, ka) for soybean oil as a drug. |
| popPK | Nugent_1984 | irrelevant | 0 | 0 | The study investigates the immunological effects of Intralipid (a lipid emulsion) on reticuloendothelial function in mice, not the pharmacokinetic parameters of soybean oil. |
| popPK | Oarada_2009 | irrelevant | 0 | 0 | The study investigates the immunological effects of dietary soybean oil on fungal infection in mice, not the pharmacokinetic disposition of soybean oil as a drug. |
| popPK | Ogiso_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propranolol, with soybean oil serving only as a dietary component to test food-drug interactions, not as the subject drug. |
| popPK | Passos_2005 | irrelevant | 0 | 0 | The study investigates intestinal gas transit and lipid infusion (Intralipid) in patients with bloating, but does not report pharmacokinetic parameters for soybean oil as the subject drug. |
| popPK | Patlolla_2008 | irrelevant | 0 | 0 | The study focuses on the delivery of etoposide using lipid nanospheres where soybean oil is merely a formulation excipient, not the subject drug for PK analysis. |
| popPK | Pavlic_2010 | irrelevant | 0 | 0 | The study investigates the effect of insulin on lipoprotein production and clearance in humans, not the pharmacokinetics of soybean oil. |
| popPK | Pelikánová_1996 | irrelevant | 0 | 0 | The study investigates renal hemodynamics and sodium handling in diabetic patients using lipid emulsions (Intralipid) as a co-administered agent, not as the subject drug for PK parameter estimation. |
| popPK | Perrault_2021 | irrelevant | 0 | 0 | The study investigates the use of intravenous lipid emulsion (Intralipid) as a treatment for brevetoxicosis in sea turtles, not the pharmacokinetics of soybean oil as a subject drug. |
| popPK | Perry_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propranolol in dogs to assess the effects of propofol and Intralipid, not the pharmacokinetics of soybean oil. |
| popPK | Piccolo_2024 | irrelevant | 0 | 0 | The study investigates physiological and lipidomic responses to Intralipid (soybean oil) in fetal sheep but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Pichard_1990 | irrelevant | 0 | 0 | The study compares different commercial fat emulsions (Intralipid, Hausmann Lipid, Lipovenös) and does not specifically report pharmacokinetic parameters for soybean oil as the subject drug. |
| popPK | Pogue_2004 | irrelevant | 0 | 0 | The study focuses on fluorescence imaging techniques for aluminum phthalocyanine in mice, not the pharmacokinetics of soybean oil. |
| popPK | Poli_2024 | irrelevant | 0 | 0 | The paper is a review on food processing effects on drug interactions and does not report pharmacokinetic parameters for soybean oil as a drug. |
| PGx | Rani_2012 | not_relevant | 0 | 0 | The study investigates the effect of dietary fats on enzyme activity in rats, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of soybean oil. |
| popPK | Reddy_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of etoposide (the drug) delivered in a soybean oil-based emulsion, not the pharmacokinetics of soybean oil itself. |
| popPK | Rittes_2016 | irrelevant | 0 | 0 | The study evaluates propofol formulations (using soybean oil as a vehicle) for pain on injection, not the pharmacokinetics of soybean oil itself. |
| popPK | Robin_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Intralipid (a fat emulsion), not soybean oil, and does not report PK parameters for soybean oil. |
| popPK | Rouaz_2021 | irrelevant | 0 | 0 | The paper is a review of excipients in pediatric formulations and does not contain pharmacokinetic data for soybean oil. |
| popPK | Rössner_1979 | irrelevant | 0 | 0 | The study investigates Intralipid (a fat emulsion) clearance in liver cirrhosis patients, not the pharmacokinetics of soybean oil as a specific subject drug. |
| popPK | Sakaeda_1994 | irrelevant | 0 | 0 | The provided evidence contains only software metadata and no scientific content regarding soybean oil pharmacokinetics. |
| popPK | Sakaeda_1998 | irrelevant | 2 | 0 | The study focuses on the biological fate of lipid emulsion particles (size, RES uptake) rather than the pharmacokinetic parameters (CL, V, ka) of soybean oil as a drug substance, and no specific numeric PK values are provided in the text. |
| popPK | Semis_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nystatin in an Intralipid formulation, not soybean oil. |
| PGx | Sergeant_2020 | not_relevant | 0 | 0 | The study reports that soybean oil supplementation failed to alter circulating fatty acid levels, and the observed pharmacogenomic effects (FADS genotype) were specific to borage oil, not soybean oil. |
| popPK | Shadkchan_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amphotericin B, not soybean oil. |
| popPK | Shah_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine, with Intralipid (soybean oil emulsion) acting only as a co-administered vehicle/comparator, not as the subject drug. |
| popPK | Shahsavari_2008 | irrelevant | 0 | 0 | The study investigates the antioxidant properties of Bunium persicum essential oil in soybean oil, not the pharmacokinetics of soybean oil as a drug. |
| popPK | Shang_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacological effects of carbon dots derived from Crataegi Fructus on hyperlipidemia and does not study soybean oil or report any pharmacokinetic parameters for it. |
| popPK | Shayeganpour_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amiodarone and its metabolite desethylamiodarone, using soybean oil only as a lipid component in the in-vitro incubation medium, not as the subject drug. |
| popPK | Shearer_2004 | irrelevant | 0 | 0 | The study investigates the metabolic effects of AMPK activation on glucose and fatty acid uptake in rats, and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Shearer_2004_2 | irrelevant | 0 | 0 | The study investigates the metabolic effects of AMPK stimulation on glucose and fatty acid clearance in rats, not the pharmacokinetics of soybean oil. |
| popPK | Sheril_2009 | irrelevant | 0 | 0 | The study investigates the impact of dietary soybean oil on cholesterol metabolism in rats, not the pharmacokinetic parameters (CL, V, etc.) of soybean oil as a drug. |
| popPK | Shevalkar_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of propofol, with soybean oil serving only as a component of the comparator formulation, not as the subject drug. |
| popPK | Shinto_2024 | irrelevant | 0 | 0 | The study is a clinical trial on omega-3 fatty acids where soybean oil is used only as a placebo vehicle, and no pharmacokinetic parameters for soybean oil are reported. |
| popPK | Shires_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Intralipid (a fat emulsion) in humans, not soybean oil, and does not report specific PK parameters for soybean oil. |
| popPK | Siqueira_2019 | irrelevant | 0 | 0 | The study is an in vitro lipolysis model assessing the solubilization of model drugs (carvedilol, cinnarizine, R3040) in SNEDDS formulations containing soybean oil, not a pharmacokinetic study of soybean oil itself. |
| popPK | Song_2004 | irrelevant | 0 | 0 | The study is a pharmacodynamic comparison of propofol formulations where soybean oil is merely an excipient, not the subject drug, and no PK parameters for soybean oil are reported. |
| popPK | Song_2004_2 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of propofol formulations, where soybean oil is merely an excipient, and no pharmacokinetic parameters for soybean oil are reported. |
| popPK | Song_2010 | irrelevant | 0 | 0 | The study focuses on chlorambucil nanospheres where soybean oil is a formulation excipient, not the subject drug for PK analysis. |
| popPK | Spear_1988 | irrelevant | 0 | 0 | The study investigates the effect of heparin on lipid clearance in infants, not the pharmacokinetic parameters (CL, V, etc.) of soybean oil as a subject drug. |
| popPK | Stahmann_1997 | irrelevant | 0 | 0 | The paper describes the enzymatic degradation of soybean oil by a fungal lipase in vitro, not the pharmacokinetics of soybean oil as a drug in a biological system. |
| popPK | Steil_2001 | irrelevant | 0 | 0 | The study focuses on beta-cell mass and insulin secretion in rats, not the pharmacokinetics of soybean oil. |
| popPK | Sun_2004 | irrelevant | 0 | 0 | The study investigates the antioxidant activity of mushroom peptides in soybean oil as a lipid system, not the pharmacokinetics of soybean oil as a drug. |
| popPK | Tachiyashiki_1993 | irrelevant | 0 | 0 | The study investigates the effect of soybean oil on the pharmacokinetics of ethanol (the subject drug), not the pharmacokinetics of soybean oil itself. |
| popPK | Tan_2021 | irrelevant | 0 | 0 | The study focuses on the interference of fish oil-based lipid emulsion (SMOFlipid) with laboratory analytes, not the pharmacokinetics of soybean oil. |
| popPK | Tang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bupivacaine in the presence of lipid emulsions, not the pharmacokinetics of soybean oil itself. |
| popPK | Tayebi_2026 | irrelevant | 0 | 0 | The study investigates the hypolipidemic and hepatoprotective effects of basil-enriched oil in mice, reporting lipid levels and toxicity predictions, but does not provide pharmacokinetic parameters (CL, V, ka, etc.) for soybean oil. |
| popPK | Taylor_1980 | irrelevant | 0 | 0 | The study investigates lipoprotein lipase activity and triglyceride clearance in hypertriglyceridaemic patients, not the pharmacokinetics of soybean oil. |
| popPK | Telletxea_2006 | irrelevant | 0 | 0 | The paper discusses propofol formulations and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Tian_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of etoposide, with soybean oil serving only as an excipient in the formulation, not as the subject drug. |
| popPK | Tibell_1995 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Cyclosporin A, with soybean oil serving only as a carrier vehicle rather than the subject drug. |
| popPK | Tikhomirov_2022 | irrelevant | 0 | 0 | The study investigates the in vitro interaction of opioids (buprenorphine, fentanyl, butorphanol) with Intralipid (which contains soybean oil), but does not report pharmacokinetic parameters for soybean oil itself. |
| popPK | Tricò_2022 | irrelevant | 0 | 0 | The study investigates the effects of Intralipid (a lipid emulsion) on glucose and insulin kinetics, not the pharmacokinetics of soybean oil as a subject drug. |
| popPK | Ueda_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug menatetrenone and oil particles, not soybean oil as the subject drug. |
| popPK | Umeyor_2019 | irrelevant | 0 | 0 | The study focuses on dihydroartemisinin as the subject drug, with soybean oil serving only as an excipient in the formulation. |
| popPK | Valavanidis_2004 | irrelevant | 0 | 0 | The study investigates the antioxidant activity and radical scavenging potential of vegetable oils in vitro, not their pharmacokinetic disposition parameters. |
| popPK | Vallgren_1986 | irrelevant | 0 | 0 | The study investigates the effect of Intralipid on bacterial clearance in septic rats, not the pharmacokinetics of soybean oil as a subject drug. |
| popPK | Verma_2016 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro/in vivo efficacy of a docetaxel nanoemulsion, where soybean oil is used only as an excipient, not as the subject drug for PK analysis. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | The paper is a review of green nanoemulsion formulation and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bupivacaine in dogs, using Intralipid (soybean oil) as a treatment/comparator rather than the subject drug. |
| PGx | Wang_2020 | not_relevant | 0 | 0 | The study investigates the association of a CEL gene variant with chicken growth traits and lipid metabolism gene expression in response to a diet, not the pharmacokinetics or pharmacodynamics of soybean oil as a drug. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of NBP on Parkinson's disease in rats, using soybean oil only as a vehicle/solvent, and contains no pharmacokinetic data for soybean oil. |
| PGx | Wang_2024_2 | not_relevant | 0 | 0 | The paper studies the genetics of fatty acid biosynthesis in soybean plants, not the pharmacogenomics of soybean oil as a drug in humans. |
| popPK | Ward_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, with soybean oil serving only as a vehicle/comparator component, not the subject drug. |
| popPK | Watson_1995 | irrelevant | 0 | 0 | The study investigates chylomicron clearance in dogs using cream and Intralipid, not the pharmacokinetics of soybean oil as a specific subject drug. |
| popPK | Wei_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of breviscapine (specifically scutellarin) delivered via a lipid emulsion, where soybean oil is merely an excipient in the formulation, not the subject drug. |
| popPK | Weibel_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of antiemetic drugs for postoperative nausea and vomiting and does not study soybean oil or report any pharmacokinetic parameters for it. |
| popPK | Weigt_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lipid emulsions on NMDA receptors in mouse neurons, not a pharmacokinetic study of soybean oil. |
| popPK | Welliver_2009 | irrelevant | 0 | 0 | The paper is a review of fospropofol (a propofol prodrug) and mentions soybean oil only as a carrier agent in traditional propofol formulations, not as the subject drug for PK parameter extraction. |
| popPK | White_2017 | irrelevant | 0 | 0 | The study models the bioavailability of carotenoids and vitamins as a function of soybean oil dose, rather than the pharmacokinetic parameters (CL, V, etc.) of soybean oil itself. |
| popPK | Wickes_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hexamethylmelamine (HMM) in mice, not soybean oil. |
| popPK | Wurm_1982 | irrelevant | 0 | 0 | The study investigates the effect of beta 2-glycoprotein-I on the clearance of Intralipid (a lipid emulsion), not the pharmacokinetics of soybean oil as the subject drug. |
| popPK | Xiang_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pitavastatin, with soybean oil serving only as a component of the drug delivery vehicle. |
| popPK | Xiao_2009 | irrelevant | 0 | 0 | The study investigates the effects of sodium salicylate on insulin resistance in humans and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Xiao_2013 | irrelevant | 0 | 0 | The study investigates the effect of glucose and fructose on lipoprotein production using Intralipid (a lipid emulsion) as a substrate, but does not report pharmacokinetic parameters for soybean oil as the subject drug. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of toltrazuril, with soybean oil serving only as an excipient in the formulation, not as the subject drug. |
| PGx | Yao_2020 | not_relevant | 0 | 0 | The paper analyzes QTLs for soybean seed oil composition in plants, not the pharmacokinetics or pharmacodynamics of soybean oil as a drug in humans. |
| popPK | Ye_2002 | irrelevant | 0 | 0 | The study investigates the metabolic effects of Pioglitazone on insulin sensitivity in rats and does not report pharmacokinetic parameters for soybean oil. |
| popPK | Zeyner_2002 | irrelevant | 0 | 0 | The study investigates acid-base and mineral status in horses fed soybean oil, not the pharmacokinetic disposition parameters (CL, V, etc.) of soybean oil itself. |
| PGx | Zhang_2019 | not_relevant | 0 | 0 | The paper discusses the genetic basis of oil content in soybean seeds (a crop trait), not the pharmacokinetics or pharmacodynamics of soybean oil as a drug in humans. |
| popPK | van_1976 | irrelevant | 0 | 0 | The paper is an electron-microscopic study of liver histology and does not report any quantitative pharmacokinetic parameters for soybean oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsoybean_oil%5D&amp;body=Drug%3A%20soybean_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_soybean_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
