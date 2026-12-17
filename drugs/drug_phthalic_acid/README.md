<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Phthalic Acid&quot;}]"></div>

# Phthalic Acid

- **generic name:** Phthalic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02746](https://go.drugbank.com/drugs/DB02746) · **PubChem:** [CID 1017](https://pubchem.ncbi.nlm.nih.gov/compound/1017)
- **molar mass:** 166.1308 g/mol (C8H6O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Phthalic_acid">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| 5cx-MEPP | metabolite | — (mass units only) | — | — | — | — |
| 5OH-MEHP | metabolite | — (mass units only) | — | — | — | — |
| 5oxo-MEHP | metabolite | — (mass units only) | — | — | — | — |
| MEHP | metabolite | — (mass units only) | — | — | — | — |
| phthalic_acid | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Sharma_2018_reference](drugs/drug_phthalic_acid/PhthalicAcid_Sharma2018_reference.md) | — | nonlinear / manual (no model) | 0 | Sharma RP et al., Development of a human physiologically…, Toxicology letters (2018) | [10.1016/j.toxlet.2018.06.1217](https://doi.org/10.1016/j.toxlet.2018.06.1217) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Lima_2021_delta_cell_index](drugs/drug_phthalic_acid/pd_Lima_2021_delta_cell_index.md) | delta cell index (cell proliferation/viability) ← phthalic acid · direct sigmoid Emax (Hill) effect | — | Lima de Albuquerque Y et al., Evaluation of the Toxicity on Lung Cell…, Life (Basel, Switzerland) (2021) | [10.3390/life11040319](https://doi.org/10.3390/life11040319) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Fan_2022_SOD](drugs/drug_phthalic_acid/pd_Fan_2022_SOD.md) | superoxide dismutase (SOD) activity ← phthalic acid · direct sigmoid Emax (Hill) effect | — | Fan X et al., Mechanistic insights into primary biotr…, Chemosphere 288(Pt 1):132491 (2022) | [10.1016/j.chemosphere.2021.132491](https://doi.org/10.1016/j.chemosphere.2021.132491) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 07:09 | 15:14 | 0/1/0 | 2/0/0 | 0/0/0 | 730,241/39,579 | einfracz / qwen4.0-35b | 18 | 11/7 | 18/0 | 0 |

## Coverage

- **PubMed hits:** 92 matched, 87 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_15 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Egbewale_2025.pdf` | Egbewale SO et al., Optimization of anthracene biodegradati…, Ecotoxicology and environme… (2025) | pd | 5 | [10.1016/j.ecoenv.2024.117431](https://doi.org/10.1016/j.ecoenv.2024.117431) | [39616665](https://www.ncbi.nlm.nih.gov/pubmed/39616665) | metadata signals extractable PD data (EC50) |
| `Jin_2024.pdf` | Jin X et al., Toxic mechanism in Daphnia magna due to…, Ecotoxicology and environme… (2024) | pd | 5 | [10.1016/j.ecoenv.2024.116338](https://doi.org/10.1016/j.ecoenv.2024.116338) | [38640799](https://www.ncbi.nlm.nih.gov/pubmed/38640799) | metadata signals extractable PD data (EC50) |
| `Martino_2025.pdf` | Martino C et al., Heatwave conditions increase the toxici…, The Science of the total en… (2025) | pd | 5 | [10.1016/j.scitotenv.2025.179479](https://doi.org/10.1016/j.scitotenv.2025.179479) | [40280102](https://www.ncbi.nlm.nih.gov/pubmed/40280102) | metadata signals extractable PD data (exposure-response) |
| `Anyanwu_2019.pdf` | Anyanwu GO et al., Pharmacological activities of a novel p…, Tropical biomedicine (2019) | pd | 4 |  | [33597424](https://www.ncbi.nlm.nih.gov/pubmed/33597424) | metadata signals extractable PD data (IC50) |
| `Czernych_2017.pdf` | Czernych R et al., Characterization of estrogenic and andr…, Environmental toxicology an… (2017) | pd | 4 | [10.1016/j.etap.2017.05.010](https://doi.org/10.1016/j.etap.2017.05.010) | [28528305](https://www.ncbi.nlm.nih.gov/pubmed/28528305) | metadata signals extractable PD data (IC50) |
| `Fan_2022.pdf` | Fan X et al., Mechanistic insights into primary biotr…, Chemosphere (2022) | pd | 4 | [10.1016/j.chemosphere.2021.132491](https://doi.org/10.1016/j.chemosphere.2021.132491) | [34624352](https://www.ncbi.nlm.nih.gov/pubmed/34624352) | metadata signals extractable PD data (EC50) |
| `Foster_1985.pdf` | Foster AC et al., Characterization of quinolinic acid pho…, Journal of neurochemistry (1985) | pd | 4 | [10.1111/j.1471-4159.1985.tb05493.x](https://doi.org/10.1111/j.1471-4159.1985.tb05493.x) | [2582090](https://www.ncbi.nlm.nih.gov/pubmed/2582090) | metadata signals extractable PD data (IC50) |
| `Ghorbanian_2021.pdf` | Ghorbanian N et al., Toward more specific inhibitor for Sola…, Journal of food biochemistry (2021) | pd | 4 | [10.1111/jfbc.13949](https://doi.org/10.1111/jfbc.13949) | [34558084](https://www.ncbi.nlm.nih.gov/pubmed/34558084) | metadata signals extractable PD data (IC50) |
| `Jonsson_2003.pdf` | Jonsson S et al., Toxicity of mono- and diesters of o-pht…, Environmental toxicology an… (2003) | pd | 4 | [10.1897/02-548](https://doi.org/10.1897/02-548) | [14713047](https://www.ncbi.nlm.nih.gov/pubmed/14713047) | metadata signals extractable PD data (EC50) |
| `Kolanchinathan_2026.pdf` | Kolanchinathan P et al., Assessment of GC-MS and antioxidant pro…, Experimental parasitology (2026) | pd | 4 | [10.1016/j.exppara.2026.109096](https://doi.org/10.1016/j.exppara.2026.109096) | [41513019](https://www.ncbi.nlm.nih.gov/pubmed/41513019) | metadata signals extractable PD data (IC50) |
| `Mesaik_2022.pdf` | Mesaik MA et al., Effects of Smokeless Tobacco Samples fr…, Current computer-aided drug… (2022) | pd | 4 | [10.2174/1573409917666211118094840](https://doi.org/10.2174/1573409917666211118094840) | [34792014](https://www.ncbi.nlm.nih.gov/pubmed/34792014) | metadata signals extractable PD data (IC50) |
| `Pasandideh_2021.pdf` | Pasandideh S et al., Evaluation of antioxidant and inhibitor…, International journal of bi… (2021) | pd | 4 | [10.1016/j.ijbiomac.2021.04.043](https://doi.org/10.1016/j.ijbiomac.2021.04.043) | [33848544](https://www.ncbi.nlm.nih.gov/pubmed/33848544) | metadata signals extractable PD data (EC50) |
| `Scholz_2003.pdf` | Scholz N, Ecotoxicity and biodegradation of phtha…, Chemosphere (2003) | pd | 4 | [10.1016/S0045-6535(03)00668-4](https://doi.org/10.1016/S0045-6535(03)00668-4) | [14505714](https://www.ncbi.nlm.nih.gov/pubmed/14505714) | metadata signals extractable PD data (EC50) |
| `Zhao_2010.pdf` | Zhao B et al., Structure-dependent inhibition of human…, Chemico-biological interact… (2010) | pd | 4 | [10.1016/j.cbi.2009.09.014](https://doi.org/10.1016/j.cbi.2009.09.014) | [19786001](https://www.ncbi.nlm.nih.gov/pubmed/19786001) | metadata signals extractable PD data (IC50) |
| `Choi_2013.pdf` | Choi K et al., In vitro intestinal and hepatic metabol…, Toxicology in vitro : an in… (2013) | pgx | 7 | [10.1016/j.tiv.2013.03.012](https://doi.org/10.1016/j.tiv.2013.03.012) | [23545481](https://www.ncbi.nlm.nih.gov/pubmed/23545481) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-17 07:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anyanwu_2019 | irrelevant | 0 | 0 | This is a phytochemistry/pharmacology study of a novel phthalic acid ester isolated from a plant, reporting in vitro enzyme inhibition IC50 values and laxative activity — no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for phthalic acid are reported. |
| popPK | Arokiyaraj_2019 | irrelevant | 0 | 0 | This is an in silico molecular docking study on anti-methanogenic properties of rhubarb compounds; phthalic acid appears only as a docking ligand (phthalic acid isobutyl octadecyl ester), not as a dosed drug with PK parameters. |
| popPK | Asong_2019 | irrelevant | 0 | 0 | This is a phytochemistry/antimicrobial study of medicinal plants; phthalic acid is merely mentioned as a GC-MS-detected compound in plant extracts, with no pharmacokinetic data whatsoever. |
| popPK | Awad_2024 | irrelevant | 0 | 0 | This paper is about antimicrobial and cytotoxic activities of bacterial metabolites (n-dibutyl phthalic acid and Bis(2-methylheptyl) phthalate) from Sphingomonas sanguinis; it contains no pharmacokinetic study or disposition parameters for phthalic acid. |
| PGx | Bustamante_2024 | not_relevant | 2 | 3 | This is an environmental exposure GWAS linking genetic variants to urinary phthalate metabolite levels (biomarkers of exposure), not a pharmacogenomic study of how genotype alters a PK or PD parameter of a phthalic acid drug. |
| popPK | Chi_2015 | irrelevant | 0 | 0 | This is an environmental science study on phthalate ester removal from water using plants and bacteria, not a pharmacokinetic study of phthalic acid as a drug. |
| PGx | Choi_2012 | not_relevant | 0 | 0 | This is an in vitro metabolic profiling study of DEHP metabolism by CYP isoforms; it does not examine how gene variants/genotypes affect PK or PD parameters of phthalic acid in a pharmacogenomic context. |
| popPK | Choi_2013 | irrelevant | 1 | 0 | This is an in vitro study of DEHP metabolism; phthalic acid is merely a metabolite of DEHP, not the dosed drug, and only intrinsic clearance values for CYP isoforms are reported, not population-PK or compartmental parameters for phthalic acid. |
| PGx | Choi_2013 | not_relevant | 0 | 0 | Paper studies in vitro metabolism of DEHP (a phthalate ester) in intestinal/hepatic systems; no gene variant/genotype/phenotype is examined and no pharmacogenomic effect on PK/PD parameters is reported. |
| popPK | Clewell_2008 | irrelevant | 2 | 1 | The study concerns di-n-butyl phthalate (DBP) and its metabolite monobutyl phthalate (MBP), not phthalic acid itself; no numeric PK parameter values for phthalic acid are present in the evidence. |
| popPK | Clewell_2009 | irrelevant | 2 | 1 | This is a toxicological/reproductive study of di-n-butyl phthalate (DBP) and its metabolite MBP in pregnant rats; no quantitative PK parameters (CL, V, Q, ka, half-life) for phthalic acid are reported, and the abstract contains no numeric disposition values. |
| popPK | Czernych_2017 | irrelevant | 0 | 0 | This is an in vitro endocrine activity study (estrogenic/androgenic) of phthalate diesters, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Egbewale_2025 | irrelevant | 0 | 0 | This is a fungal biodegradation study of anthracene; phthalic acid is merely detected as a metabolite of anthracene degradation, with no pharmacokinetic parameters reported. |
| popPK | Elnaggar_2023 | irrelevant | 0 | 0 | This is a natural product chemistry paper reporting isolation and structural elucidation of compounds from a marine fungus; phthalic acid is merely one of several isolated metabolites, and no quantitative pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for it. |
| popPK | Fan_2022 | irrelevant | 1 | 0 | This is a mechanistic/toxicological study of diethyl phthalate biotransformation in earthworms with no quantitative pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) reported for phthalic acid. |
| popPK | Fang_2014 | irrelevant | 0 | 0 | This is an environmental science study on sorption of phthalate esters (DBP, DOP) onto aged refuse in landfills, not a pharmacokinetic study of phthalic acid in any organism. |
| popPK | Fang_2023 | irrelevant | 0 | 0 | This is an in vitro metabolomics study of MEHP (a DEHP metabolite) on trophoblast cells, with no pharmacokinetic parameters for phthalic acid or any drug disposition modeling. |
| popPK | Foster_1985 | irrelevant | 0 | 0 | Phthalic acid is only mentioned as an enzyme inhibitor (IC50 value); the paper is about QPRT enzyme characterization, not pharmacokinetics of phthalic acid. |
| popPK | Fu_2007 | irrelevant | 0 | 0 | This paper is about estrogenic activity of xenoestrogens (including phthalic acid esters) using a yeast screen in fish; it has no pharmacokinetic parameters for phthalic acid. |
| popPK | Ghorbanian_2021 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| popPK | Han_2022 | irrelevant | 0 | 0 | Phthalic acid is mentioned only as a structural derivative isolated from a plant; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Heredia-Ortiz_2013 | irrelevant | 3 | 2 | Phthalic acid is only a biomarker/metabolite of folpet (the actual drug/compound studied); quantitative PK parameters (CL, Vd) are reported for phthalimide, not for phthalic acid itself, and PAeq values could not be fully parameterized. |
| popPK | Hou_2015 | irrelevant | 0 | 0 | This is an epidemiological study on phthalate ester exposure and obesity in adolescents, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for phthalic acid or any drug. |
| popPK | Hurst_2003 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on PPAR activation by phthalate monoesters, not a pharmacokinetic study; no PK parameters for phthalic acid are reported. |
| popPK | Jameel_2023 | irrelevant | 0 | 0 | The study is about flubendiamide (a phthalic acid diamide insecticide) in Spodoptera litura larvae; phthalic acid is merely mentioned as a chemical class descriptor, not studied as a drug, and no PK disposition parameters are reported. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | This is an epidemiological study on associations between phthalate exposure and physical growth in children; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for phthalic acid or any drug. |
| popPK | Jin_2024 | irrelevant | 0 | 0 | This is an ecotoxicology study on Daphnia magna exposed to phthalic acid esters and CuO nanoparticles; no pharmacokinetic parameters for phthalic acid are reported. |
| popPK | Jonsson_2003 | irrelevant | 0 | 0 | This is an ecotoxicology study reporting EC50 values for aquatic organisms, not a pharmacokinetic study with disposition parameters for phthalic acid. |
| popPK | Jönsson_2005 | irrelevant | 0 | 0 | This is an epidemiological study of reproductive biomarkers; phthalic acid is measured only as a urinary exposure biomarker, with no pharmacokinetic parameters reported. |
| popPK | Kao_2012 | irrelevant | 1 | 1 | The study examines monoethyl phthalate (MEP) and diethyl phthalate (DEP), not phthalic acid itself; phthalic acid is explicitly mentioned only as a metabolite that was NOT detected among the minor metabolites. |
| PGx | Kehinde_2019 | not_relevant | 0 | 0 | Phthalic acid appears only as a phytochemical predicted to inhibit CYP3A4; no gene variant/genotype/phenotype is studied and no pharmacogenomic effect on a PK or PD parameter of phthalic acid is reported. |
| popPK | Khan_2025 | irrelevant | 0 | 0 | This is a synthesis and in vitro antimicrobial study of phthalimide derivatives; phthalic acid is merely a starting material, and no pharmacokinetic parameters are reported. |
| popPK | Kluwe_1982 | irrelevant | 2 | 0 | This is a narrative review of phthalate ester pharmacokinetics with no quantitative disposition parameters (CL, V, Q, ka, half-life values) reported for phthalic acid or any other compound. |
| popPK | Kolanchinathan_2026 | irrelevant | 0 | 0 | Phthalic acid is merely identified as a minor compound (2.58%) in a seaweed extract via GC-MS; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Kremer_2005 | irrelevant | 1 | 0 | The study concerns di-n-butyl phthalate (DBP) and its metabolite monobutyl phthalate (MBP), not phthalic acid itself; no quantitative PK parameter values are reported in the evidence. |
| popPK | Kristiansen_2004 | irrelevant | 0 | 0 | This paper is about glycogen phosphorylase inhibitors for type 2 diabetes; phthalic acid is merely a structural moiety in a compound name, not a dosed drug with PK parameters. |
| popPK | Li_2012 | irrelevant | 0 | 0 | This is a phytochemistry/antioxidant study of Podophyllum hexandrum extracts; phthalic acid appears only as a GC-MS contaminant (diisobutyl ester) with no pharmacokinetic parameters reported. |
| popPK | Li_2019 | irrelevant | 0 | 0 | This paper is about developing an icELISA method to detect flubendiamide (a phthalic acid diamide insecticide) residues in environmental samples; it contains no pharmacokinetic parameters for phthalic acid or any drug. |
| popPK | Li_2019_2 | irrelevant | 0 | 0 | This paper is about an enzyme immunoassay for detecting butyl benzyl phthalate in environmental samples, not a pharmacokinetic study of phthalic acid. |
| popPK | Li_2023 | irrelevant | 0 | 0 | Phthalic acid is merely a coexisting substrate in a bacterial biodegradation study of PAHs; no pharmacokinetic parameters are reported. |
| popPK | Liang_2022 | irrelevant | 0 | 0 | This is an epidemiological study on phthalate exposure and gestational diabetes risk; no pharmacokinetic parameters (CL, V, Q, ka, half-life with volume) are reported for phthalic acid or any related compound. |
| popPK | Lima_2021 | irrelevant | 0 | 0 | This is an in-vitro cytotoxicity study on A549 lung cells; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for phthalic acid or any other compound. |
| popPK | Machala_1996 | irrelevant | 0 | 0 | Phthalic acid is only mentioned as dialkylesters used as enzyme inducers; no pharmacokinetic parameters are reported for phthalic acid. |
| popPK | Martino_2025 | irrelevant | 0 | 0 | This is an ecotoxicology study on sea urchin embryos exposed to phthalic acid esters; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for any organism. |
| popPK | McNally_2023 | irrelevant | 1 | 0 | The paper models DEHTP (di-(2-ethylhexyl) terephthalate), a terephthalate ester, not phthalic acid (1,2-benzenedicarboxylic acid) itself; no PK parameters for phthalic acid are reported. |
| popPK | Mesaik_2022 | irrelevant | 0 | 0 | This is an in-vitro/molecular docking study on smokeless tobacco effects on nitric oxide; phthalic acid is only mentioned as a chemical class (phthalic acid ester) in tobacco samples, with no pharmacokinetic parameters reported. |
| popPK | Miura_2019 | irrelevant | 2 | 0 | The study focuses on DINP and its metabolite MINP, not phthalic acid as the subject drug; no quantitative PK parameters for phthalic acid are reported in the evidence. |
| popPK | Mori_2022 | irrelevant | 0 | 0 | This is an in vitro receptor activation study (TRPA1 calcium influx assays) examining EC50 values for phthalate esters on ion channels, not a pharmacokinetic study reporting disposition parameters such as CL, V, or Q for phthalic acid. |
| popPK | Nong_2025 | irrelevant | 0 | 0 | This is a synthetic organic chemistry paper about enantioselective synthesis of tetracoordinate boron compounds; phthalic acid appears only as p-phthalic acid (PTA), a basic additive/co-catalyst, with no pharmacokinetic data whatsoever. |
| popPK | Owolabi_2024 | irrelevant | 0 | 0 | This paper is about antimicrobial activity of Hippocratea indica leaf extract against Salmonella Typhi; phthalic acid is not studied and no pharmacokinetic parameters are reported. |
| popPK | Pasandideh_2021 | irrelevant | 0 | 0 | Phthalic acid is mentioned only as a minor GC-MS component (0.72%) of Citrus aurantium extract; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Scholz_2003 | irrelevant | 0 | 0 | This is an ecotoxicology/biodegradation study of phthalate monoesters, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Sharma_2018 | irrelevant | 2 | 1 | The paper is a PBPK model of DEHP (di-2-ethylhexyl phthalate), not phthalic acid; phthalic acid is only mentioned as a terminal metabolite with no PK parameters reported for it, and no numeric disposition values for phthalic acid appear in the evidence. |
| popPK | Sol_2025 | irrelevant | 0 | 0 | This is an epidemiological cohort study examining associations between prenatal phthalate exposure and childhood BMI; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for phthalic acid or any other compound. |
| popPK | Song_2014 | irrelevant | 0 | 0 | This is an epidemiological study on urinary phthalate metabolite exposure and weight change, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for phthalic acid. |
| popPK | Song_2019 | irrelevant | 0 | 0 | This is an ecotoxicology study on earthworms examining oxidative stress and DNA damage from phthalate esters, with no pharmacokinetic parameters reported. |
| popPK | Sun_2015 | irrelevant | 0 | 0 | This paper describes an ELISA assay for detecting dimethyl phthalate in milk; it is an analytical/food-safety study with no pharmacokinetic parameters for phthalic acid. |
| popPK | Tan_2024 | irrelevant | 0 | 0 | This is an epidemiological case-control study on phthalate exposure and type 2 diabetes risk, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for phthalic acid or any drug. |
| popPK | Tauheed_2022 | irrelevant | 0 | 0 | This is an antitrypanosomal phytochemistry study of Anogeissus leiocarpa; phthalic acid appears only as a GC-MS-detected compound (phthalic acid, di(2-propylpentyl) ester) with no pharmacokinetic parameters reported. |
| popPK | Vats_2025 | irrelevant | 0 | 0 | This is a botanical/ethnopharmacological review of Tecomella undulata; phthalic acid is merely listed as a phytochemical metabolite identified by GC-MS, with no pharmacokinetic study or disposition parameters. |
| PGx | Wahengbam_2023 | not_relevant | 0 | 0 | Phthalic acid is mentioned only as a plant metabolite in cassava postharvest deterioration; no pharmacogenomic effect on any PK/PD parameter of a drug is reported. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | This is an environmental science study on migration/release of dibutyl-phthalate in soil, not a pharmacokinetic study of phthalic acid in any organism. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | This paper describes an immunosensor for environmental detection of dibutyl phthalate (a phthalate ester), not a pharmacokinetic study of phthalic acid or any drug disposition parameters. |
| popPK | Wang_2025_2 | irrelevant | 0 | 0 | This is a neuroimaging/epidemiological study on prenatal exposure to endocrine-disrupting chemicals (including phthalate metabolites) and adolescent brain development; it contains no pharmacokinetic parameters for phthalic acid or any drug. |
| PGx | Xie_2009 | not_relevant | 0 | 0 | This is an environmental microbiology study on soil microbial diversity, not a pharmacogenomic study examining gene variants affecting PK/PD parameters of phthalic acid. |
| popPK | Yan_2023 | irrelevant | 0 | 0 | Phthalic acid is used only as a metal-binding pharmacophore fragment in antibiotic inhibitor discovery; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Zhang_2011 | irrelevant | 0 | 0 | This paper is about phytotoxic and antifungal metabolites from a fungus; "phthalic acid" appears only as part of a compound name (phthalic acid butyl isobutyl ester) and has no pharmacokinetic study or disposition parameters. |
| popPK | Zhao_2010 | irrelevant | 0 | 0 | This is an in-vitro enzyme inhibition study of phthalates on 11beta-HSD2; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for phthalic acid or any other compound. |
| PGx | Zhu_2019 | not_relevant | 0 | 0 | This is a plant science study on DBP metabolism/degradation in rice cultivars, not a pharmacogenomic study of a gene variant affecting a PK/PD parameter of phthalic acid in a pharmacological/clinical context. |
| popPK | unknown_1995 | irrelevant | 0 | 0 | This is a toxicology/carcinogenesis study of diethylphthalate and dimethylphthalate in rats and mice with no pharmacokinetic parameters reported for phthalic acid or any other drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphthalic_acid%5D&amp;body=Drug%3A%20phthalic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phthalic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-17 07:03 UTC</sub>
