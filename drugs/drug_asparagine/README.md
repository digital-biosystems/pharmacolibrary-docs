<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Asparagine&quot;}]"></div>

# Asparagine

- **generic name:** Asparagine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00174](https://go.drugbank.com/drugs/DB00174) · **PubChem:** [CID 6267](https://pubchem.ncbi.nlm.nih.gov/compound/6267)
- **molar mass:** 132.1179 g/mol (C4H8N2O3) — DrugBank
- **groups:** approved, nutraceutical, withdrawn

## About

**Description.** A non-essential amino acid that is involved in the metabolic control of cell functions in nerve and brain tissue. It is biosynthesized from aspartic acid and ammonia by asparagine synthetase. (From Concise Encyclopedia Biochemistry and Molecular Biology, 3rd ed)

**Indication.** Used for nutritional supplementation, also for treating dietary shortage or imbalance.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00174">DrugBank DB00174</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ghasemi_2017_IC50](drugs/drug_asparagine/pd_Ghasemi_2017_IC50.md) | cytotoxic effects biomarker turnover ← asparagine | — | Ghasemi A et al., Cloning and characterization of Halomon…, Applied microbiology and bi… (2017) | [10.1007/s00253-017-8456-5](https://doi.org/10.1007/s00253-017-8456-5) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **SOD2** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Alachkar_2017](drugs/drug_asparagine/pgx_Alachkar_2017_SOD2_safety.md) | Alachkar H et al., Expression and polymorphism (rs4880) of…, The pharmacogenomics journal (2017) | [10.1038/tpj.2016.7](https://doi.org/10.1038/tpj.2016.7) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=asparagine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ASNS (unknown), ASRGL1 (substrate), NARS1 (unknown), NARS2 (unknown), SLC16A10 (inhibitor), SLC1A5 (unknown), SLC38A1 (inhibitor), SOD2 (safety_allele).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 04:57 | 35:13 | 0/0/0 | 1/0/0 | 1/0/0 | 955,768/76,545 | einfracz / qwen3.8-27b | 19 | 4/12 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 11923 matched, 324 returned
- **screened:** 10  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_31 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Berg_1993.pdf` | Berg SL et al., Pharmacokinetics of PEG-L-asparaginase…, Cancer chemotherapy and pha… (1993) | popPK | 6 | [10.1007/BF00686177](https://doi.org/10.1007/BF00686177) | [8324873](https://pubmed.ncbi.nlm.nih.gov/8324873) | The study measures L-asparagine depletion in rhesus monkeys following L-asparaginase administration, providing quantitative concentration-time data, but it does not fit the standard definition of a pharmacokinetic study reporting disposition parameters (CL, V, t1/2 with V) for the drug asparagine itself (which is endogenous and depleting, not administered as a drug with defined input). |
| `Avramis_2007.pdf` | Avramis VI et al., Pharmacoanalytical assays of Erwinia as…, Anticancer research (2007) | pd | 5 |  | [17695416](https://www.ncbi.nlm.nih.gov/pubmed/17695416) | metadata signals extractable PD data (PK-PD) |
| `Borghorst_2014.pdf` | Borghorst S et al., Comparative pharmacokinetic/pharmacodyn…, Cancer chemotherapy and pha… (2014) | pd | 5 | [10.1007/s00280-014-2506-9](https://doi.org/10.1007/s00280-014-2506-9) | [24934864](https://www.ncbi.nlm.nih.gov/pubmed/24934864) | metadata signals extractable PD data (PK/PD) |
| `Simay_2022.pdf` | Simay S et al., Recombinant production and characteriza…, Applied microbiology and bi… (2022) | pd | 5 | [10.1007/s00253-022-12058-y](https://doi.org/10.1007/s00253-022-12058-y) | [35876873](https://www.ncbi.nlm.nih.gov/pubmed/35876873) | metadata signals extractable PD data (IC50) |
| `Ajewole_2018.pdf` | Ajewole E et al., Structural basis of potassium activatio…, The FEBS journal (2018) | pd | 4 | [10.1111/febs.14428](https://doi.org/10.1111/febs.14428) | [29498803](https://www.ncbi.nlm.nih.gov/pubmed/29498803) | metadata signals extractable PD data (EC50) |
| `Boess_1997.pdf` | Boess FG et al., Analysis of the ligand binding site of…, Neuropharmacology (1997) | pd | 4 | [10.1016/s0028-3908(97)00044-0](https://doi.org/10.1016/s0028-3908(97)00044-0) | [9225289](https://www.ncbi.nlm.nih.gov/pubmed/9225289) | metadata signals extractable PD data (concentrationeffect) |
| `Byambaragchaa_2018.pdf` | Byambaragchaa M et al., Site specificity of eel luteinizing hor…, General and comparative end… (2018) | pd | 4 | [10.1016/j.ygcen.2018.07.015](https://doi.org/10.1016/j.ygcen.2018.07.015) | [30056138](https://www.ncbi.nlm.nih.gov/pubmed/30056138) | metadata signals extractable PD data (EC50) |
| `Chartrel_1995.pdf` | Chartrel N et al., Frog vasoactive intestinal polypeptide…, Endocrinology (1995) | pd | 4 | [10.1210/endo.136.7.7540547](https://doi.org/10.1210/endo.136.7.7540547) | [7540547](https://www.ncbi.nlm.nih.gov/pubmed/7540547) | metadata signals extractable PD data (EC50) |
| `Di_2020.pdf` | Di Francesco A et al., Aureobasidium pullulans volatile organi…, Food microbiology (2020) | pd | 4 | [10.1016/j.fm.2019.103395](https://doi.org/10.1016/j.fm.2019.103395) | [31948636](https://www.ncbi.nlm.nih.gov/pubmed/31948636) | metadata signals extractable PD data (EC50) |
| `Francis_1993.pdf` | Francis B et al., Inhibition of metalloproteinases in Bot…, Toxicon : official journal… (1993) | pd | 4 | [10.1016/0041-0101(93)90224-7](https://doi.org/10.1016/0041-0101(93)90224-7) | [8212033](https://www.ncbi.nlm.nih.gov/pubmed/8212033) | metadata signals extractable PD data (IC50) |
| `Goudet_2001.pdf` | Goudet C et al., Characterization of two Bunodosoma gran…, British journal of pharmaco… (2001) | pd | 4 | [10.1038/sj.bjp.0704361](https://doi.org/10.1038/sj.bjp.0704361) | [11704639](https://www.ncbi.nlm.nih.gov/pubmed/11704639) | metadata signals extractable PD data (EC50) |
| `Halliwell_1999.pdf` | Halliwell RF et al., Subunit-selective modulation of GABAA r…, The European journal of neu… (1999) | pd | 4 | [10.1046/j.1460-9568.1999.00709.x](https://doi.org/10.1046/j.1460-9568.1999.00709.x) | [10457186](https://www.ncbi.nlm.nih.gov/pubmed/10457186) | metadata signals extractable PD data (EC50) |
| `Hamdan_2002.pdf` | Hamdan FF et al., A novel Schistosoma mansoni G protein-c…, Molecular and biochemical p… (2002) | pd | 4 | [10.1016/s0166-6851(01)00400-5](https://doi.org/10.1016/s0166-6851(01)00400-5) | [11755188](https://www.ncbi.nlm.nih.gov/pubmed/11755188) | metadata signals extractable PD data (EC50) |
| `Jiao_2017.pdf` | Jiao L et al., Site-saturation mutagenesis library con…, Applied microbiology and bi… (2017) | pd | 4 | [10.1007/s00253-017-8347-9](https://doi.org/10.1007/s00253-017-8347-9) | [28601895](https://www.ncbi.nlm.nih.gov/pubmed/28601895) | metadata signals extractable PD data (IC50) |
| `Kosugi_1992.pdf` | Kosugi S et al., Identification of separate determinants…, Molecular endocrinology (Ba… (1992) | pd | 4 | [10.1210/mend.6.2.1349156](https://doi.org/10.1210/mend.6.2.1349156) | [1349156](https://www.ncbi.nlm.nih.gov/pubmed/1349156) | metadata signals extractable PD data (EC50) |
| `Maqsood_2020.pdf` | Maqsood A et al., Cytological and Gene Profile Expression…, International journal of mo… (2020) | pd | 4 | [10.3390/ijms21144865](https://doi.org/10.3390/ijms21144865) | [32660143](https://www.ncbi.nlm.nih.gov/pubmed/32660143) | metadata signals extractable PD data (EC50) |
| `Okazaki_1999.pdf` | Okazaki R et al., A novel activating mutation in calcium-…, The Journal of clinical end… (1999) | pd | 4 | [10.1210/jcem.84.1.5385](https://doi.org/10.1210/jcem.84.1.5385) | [9920108](https://www.ncbi.nlm.nih.gov/pubmed/9920108) | metadata signals extractable PD data (EC50) |
| `Santer_2025.pdf` | Santer V et al., Intracorneal iontophoretic delivery of…, International journal of ph… (2025) | pd | 4 | [10.1016/j.ijpharm.2024.125096](https://doi.org/10.1016/j.ijpharm.2024.125096) | [39694162](https://www.ncbi.nlm.nih.gov/pubmed/39694162) | metadata signals extractable PD data (IC50) |
| `Sunkara_1987.pdf` | Sunkara PS et al., Antiretroviral activity of castanosperm…, Biochemical and biophysical… (1987) | pd | 4 | [10.1016/0006-291x(87)91096-5](https://doi.org/10.1016/0006-291x(87)91096-5) | [2960321](https://www.ncbi.nlm.nih.gov/pubmed/2960321) | metadata signals extractable PD data (IC50) |
| `Vandenberg_1993.pdf` | Vandenberg RJ et al., The extracellular disulfide loop motif…, Molecular pharmacology (1993) | pd | 4 |  | [8393521](https://www.ncbi.nlm.nih.gov/pubmed/8393521) | metadata signals extractable PD data (EC50) |
| `Wang_1991.pdf` | Wang CD et al., Site-directed mutagenesis of alpha 2A-a…, Molecular pharmacology (1991) | pd | 4 |  | [1678850](https://www.ncbi.nlm.nih.gov/pubmed/1678850) | metadata signals extractable PD data (EC50) |
| `Wang_2021.pdf` | Wang M et al., Characterization and analysis of antiox…, Food chemistry (2021) | pd | 4 | [10.1016/j.foodchem.2020.128047](https://doi.org/10.1016/j.foodchem.2020.128047) | [32949916](https://www.ncbi.nlm.nih.gov/pubmed/32949916) | metadata signals extractable PD data (IC50) |
| `Yan_1997.pdf` | Yan SZ et al., The conserved asparagine and arginine a…, The Journal of biological c… (1997) | pd | 4 | [10.1074/jbc.272.19.12342](https://doi.org/10.1074/jbc.272.19.12342) | [9139678](https://www.ncbi.nlm.nih.gov/pubmed/9139678) | metadata signals extractable PD data (EC50) |
| `Yun_2007.pdf` | Yun MK et al., Crystal structure and allosteric regula…, Journal of molecular biology (2007) | pd | 4 | [10.1016/j.jmb.2007.03.061](https://doi.org/10.1016/j.jmb.2007.03.061) | [17451745](https://www.ncbi.nlm.nih.gov/pubmed/17451745) | metadata signals extractable PD data (sigmoid) |
| `Rayinda_2024.pdf` | Rayinda T et al., Gene-Environment Interaction Between CY…, JAMA dermatology (2024) | pgx | 8 | [10.1001/jamadermatol.2024.1315](https://doi.org/10.1001/jamadermatol.2024.1315) | [38809548](https://www.ncbi.nlm.nih.gov/pubmed/38809548) | metadata signals extractable PGX data (CYP1B1, PK/PD-context) |
| `Yang_2022.pdf` | Yang X et al., Effects of multi-walled carbon nanotube…, Ecotoxicology and environme… (2022) | pgx | 7 | [10.1016/j.ecoenv.2022.114158](https://doi.org/10.1016/j.ecoenv.2022.114158) | [36228358](https://www.ncbi.nlm.nih.gov/pubmed/36228358) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Akao_2012.pdf` | Akao H et al., Genetic variation at the SLCO1B1 gene l…, Atherosclerosis (2012) | pgx | 5 | [10.1016/j.atherosclerosis.2011.09.028](https://doi.org/10.1016/j.atherosclerosis.2011.09.028) | [22189199](https://www.ncbi.nlm.nih.gov/pubmed/22189199) | metadata signals extractable PGX data (SLCO1B1) |
| `Diop_2005.pdf` | Diop NK et al., N-Linked glycosylation of the human ABC…, Biochemistry (2005) | pgx | 5 | [10.1021/bi0479858](https://doi.org/10.1021/bi0479858) | [15807535](https://www.ncbi.nlm.nih.gov/pubmed/15807535) | metadata signals extractable PGX data (ABCG2) |
| `Girard-Bock_2016.pdf` | Girard-Bock C et al., A Rare UGT2B7 Variant Creates a Novel N…, Drug metabolism and disposi… (2016) | pgx | 5 | [10.1124/dmd.116.071860](https://doi.org/10.1124/dmd.116.071860) | [27612916](https://www.ncbi.nlm.nih.gov/pubmed/27612916) | metadata signals extractable PGX data (UGT2B7) |
| `Marafi_2022.pdf` | Marafi D et al., Biallelic variants in SLC38A3 encoding…, Brain : a journal of neurol… (2022) | pgx | 5 | [10.1093/brain/awab369](https://doi.org/10.1093/brain/awab369) | [34605855](https://www.ncbi.nlm.nih.gov/pubmed/34605855) | metadata signals extractable PGX data (SLC38A3) |
| `de_2023.pdf` | de Wit K et al., Rifaximin stimulates nitrogen detoxific…, Liver international : offic… (2023) | pgx | 5 | [10.1111/liv.15491](https://doi.org/10.1111/liv.15491) | [36463417](https://www.ncbi.nlm.nih.gov/pubmed/36463417) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-12 04:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adegbite_2023 | irrelevant | 0 | 0 | The study focuses on dasatinib nephrotoxicity and pharmacokinetics, not asparagine. |
| popPK | Agrawal_2013 | irrelevant | 0 | 0 | This is a review of the therapeutic properties of L-asparaginase (the enzyme), not a study reporting quantitative pharmacokinetic parameters (CL, V, etc.) for asparagine itself. |
| popPK | Ajewole_2018 | irrelevant | 0 | 0 | This paper focuses on the structural and kinetic properties of plant-derived asparaginase enzymes, not the pharmacokinetic disposition of asparagine in a biological subject. |
| PGx | Akao_2012 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects of SLCO1B1 variants on pravastatin response, not asparagine. |
| popPK | Albertsen_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Erwinia asparaginase (the enzyme), not asparagine (the substrate/drug), and does not provide quantitative PK parameters for asparagine. |
| PGx | An_2023 | not_relevant | 0 | 0 | The paper investigates the hepatotoxicity of Tripterygium glycosides in rats, focusing on metabolic and transcriptomic changes, and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of asparagine. |
| PGx | Andleeb_2023 | not_relevant | 0 | 0 | The paper discusses plant senescence and nitrogen metabolism in wheat, not the pharmacokinetics or pharmacodynamics of the drug L-asparaginase or asparagine in humans. |
| popPK | Aoki_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Gln117 tissue-type plasminogen activator (a protein), where "asparagine" is only mentioned as the amino acid mutated to glutamine, not as the subject drug. |
| popPK | Appel_2008 | irrelevant | 0 | 0 | The study investigates PEG-asparaginase (an enzyme) and its effect on asparagine levels, rather than the pharmacokinetics of asparagine itself, and no quantitative PK parameters for asparagine (CL, V, t1/2) are reported in the text. |
| popPK | Asproni_2005 | irrelevant | 0 | 0 | The paper focuses on GABA(A) receptor pharmacology and mentions asparagine only as a specific amino acid residue within a protein subunit, not as a pharmacokinetic subject. |
| popPK | Avramis_2002 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of the enzyme asparaginase, not the PK parameters of asparagine itself. |
| popPK | Avramis_2005 | irrelevant | 2 | 0 | The paper is a review of pharmacokinetic/pharmacodynamic relationships for asparaginase (the enzyme) rather than a primary study reporting quantitative disposition parameters for the drug asparagine itself. |
| popPK | Avramis_2007 | irrelevant | 3 | 0 | The study reports the pharmacokinetics of the drug Erwinia asparaginase (erwinase), not the substrate asparagine; while asparagine concentrations are mentioned as a pharmacodynamic response, no population PK parameters (CL, V, Q, ka) for asparagine itself are reported. |
| popPK | Ayyadevara_2015 | irrelevant | 0 | 0 | The paper investigates protein aggregation and chaperone function in C. elegans models of neurodegenerative diseases and does not report pharmacokinetic parameters for asparagine. |
| popPK | Balzarini_1996 | irrelevant | 0 | 0 | The paper is an in-vitro virology study on HIV reverse transcriptase inhibitors and mutations; "asparagine" is only mentioned as an amino acid residue mutation (Lys103 to threonine/asparagine) in the virus, not as a drug subject of PK analysis. |
| PGx | Barbier_2000 | not_relevant | 0 | 0 | The paper studies UGT2B enzyme stability and glycosylation, not the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| popPK | Barbour_2023 | irrelevant | 0 | 0 | The paper focuses on clinical risk factors for treatment response in membranous nephropathy and does not report pharmacokinetic parameters for asparagine. |
| PGx | Batushansky_2015 | not_relevant | 0 | 0 | The paper discusses asparagine levels in Arabidopsis plants, not human pharmacokinetics or pharmacodynamics. |
| popPK | Berg_1993 | relevant | 6 | 4 | The study measures L-asparagine depletion in rhesus monkeys following L-asparaginase administration, providing quantitative concentration-time data, but it does not fit the standard definition of a pharmacokinetic study reporting disposition parameters (CL, V, t1/2 with V) for the drug asparagine itself (which is endogenous and depleting, not administered as a drug with defined input). |
| popPK | Bergman_1985 | irrelevant | 0 | 0 | The paper studies the electrophysiological mechanism of asparagine-induced depolarization in Xenopus embryos (in vitro/physiology), not pharmacokinetic disposition parameters like clearance or volume of distribution. |
| PGx | Bishop_1995 | not_relevant | 0 | 0 | The paper investigates the effect of glycosylation sites on FSH pharmacokinetics and pharmacodynamics, which is unrelated to the drug asparagine. |
| popPK | Bleyer_2015 | irrelevant | 0 | 0 | The paper discusses the clinical application of asparaginase enzyme activity monitoring for allergy management, not the pharmacokinetic parameters (CL, V, etc.) of the drug asparagine. |
| PGx | Bocca_2018 | not_relevant | 0 | 0 | The study investigates metabolic pathways in OPA1-deficient cells and is not about pharmacokinetics or pharmacodynamics of the drug asparagine. |
| popPK | Boess_1997 | irrelevant | 0 | 0 | The paper is a structural biology study on 5-HT3 receptor mutagenesis, not a pharmacokinetic study of asparagine. |
| popPK | Borghorst_2014 | irrelevant | 3 | 0 | The study reports PK parameters for asparaginase (the enzyme/drug), not asparagine (the substrate/amino acid), and no numeric values for asparagine are present. |
| popPK | Boune_2020 | irrelevant | 0 | 0 | The paper is a review on glycosylation of therapeutic proteins (mAbs) and does not report pharmacokinetic parameters for the drug asparagine. |
| popPK | Bovenschen_2005 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of coagulation factor VIII (FVIII) and mentions asparagine only in the context of "asparagine-linked oligosaccharide structures" (N-glycosylation), not as the drug subject. |
| popPK | Bräm_2026 | irrelevant | 0 | 0 | The paper is a methods development study using warfarin and neonatal data, with no mention or data for asparagine. |
| PGx | Butnev_2022 | not_relevant | 0 | 0 | The paper characterizes the glycan structure of the FSH hormone (specifically at Asparagine 52) and does not report pharmacokinetic or pharmacodynamic effects of asparagine (the drug) or pharmacogenomic variants. |
| popPK | Byambaragchaa_2018 | irrelevant | 0 | 0 | The paper investigates the glycosylation sites of eel luteinizing hormone and mentions asparagine only as the amino acid residue for N-linked glycosylation, not as a pharmacokinetic subject drug. |
| PGx | Cao_2023 | not_relevant | 0 | 0 | The paper investigates the structural stability of the enzyme glucose-6-phosphatase-alpha and does not involve the drug asparagine. |
| PGx | Carleton_2010 | not_relevant | 0 | 0 | The paper describes a diagnostic assay for a genetic mutation (Y438N) causing maple syrup urine disease, not the pharmacogenomics of the drug asparagine. |
| popPK | Cascarina_2018 | irrelevant | 0 | 0 | The paper investigates protein aggregation and degradation in yeast prion models, not the pharmacokinetics of the drug asparagine. |
| popPK | Chartrel_1995 | irrelevant | 0 | 0 | The paper discusses frog VIP and galanin peptides and their effects on cAMP; asparagine is only mentioned as an amino acid substitution in the peptide sequence, not as a drug with pharmacokinetics. |
| popPK | Chatterjee_2006 | irrelevant | 0 | 0 | The paper reviews insulin glargine pharmacokinetics, mentioning asparagine only as an amino acid residue modified in the insulin structure, not as a drug subject to PK analysis. |
| PGx | Chen_1992 | not_relevant | 0 | 0 | The paper studies asparagine as an endogenous nutrient regulating gene expression, not as a drug subject to pharmacogenomic PK/PD analysis. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rivaroxaban, not asparagine. |
| popPK | Chien_2014 | irrelevant | 1 | 0 | This study evaluates the pharmacology and efficacy of L-asparaginase (an enzyme that metabolizes L-asparagine), not the pharmacokinetic parameters of the subject drug L-asparagine itself. |
| PGx | Chowdhury_2022 | not_relevant | 0 | 0 | The study is about the metabolic reprogramming in maize roots, not a pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Clements_2026 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of belantamab mafodotin, not asparagine. |
| popPK | Collen_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tissue-type plasminogen activator (t-PA) mutants, not the drug asparagine. |
| PGx | Collen_1994 | not_relevant | 2 | 2 | The paper reports a protein engineering variant (amino acid substitution) and its altered efficacy/clearance in a dog model, not a human pharmacogenomic effect based on a gene variant/genotype. |
| popPK | Connelly_1998 | irrelevant | 0 | 0 | The paper describes hepatic lipase deficiency and lipoprotein metabolism, containing no pharmacokinetic data for asparagine. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for lamivudine (3TC), not asparagine. |
| PGx | Cotrin_2025 | not_relevant | 0 | 0 | The paper reports metabolomic signatures (including L-asparagine) associated with Parkinson's disease genetics, but it does not investigate the pharmacokinetics or pharmacodynamics of asparagine as a drug. |
| PGx | Coutinho_2024 | not_relevant | 0 | 0 | The paper investigates metabolic changes in genetically modified soybean plants under drought stress and does not report on human pharmacogenomics or the pharmacokinetics of asparagine. |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a narrative review on artificial intelligence tools in pharmaceutical science and does not report any pharmacokinetic data for asparagine. |
| popPK | Di_2020 | irrelevant | 0 | 0 | The paper discusses the use of asparagine as a culture medium component to enhance fungal antagonism in plant pathology, not as a drug for pharmacokinetic analysis. |
| PGx | Diop_2005 | not_relevant | 0 | 0 | The paper investigates the structural biology of the ABCG2 protein and its glycosylation, not the pharmacogenomics of the drug L-asparagine or its PK/PD parameters. |
| PGx | Dlamini_2010 | not_relevant | 0 | 0 | The paper investigates malaria drug resistance mechanisms (P. falciparum mutations) and does not report pharmacogenomic effects on the PK/PD of the drug asparagine. |
| popPK | Du_2026 | irrelevant | 0 | 0 | The paper studies ticagrelor pharmacokinetics and pharmacodynamics, not asparagine. |
| PGx | Ejby_2019 | not_relevant | 0 | 0 | The paper discusses bacterial transporters and oligosaccharide binding, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of the drug asparagine. |
| popPK | El-Fagal_2025 | irrelevant | 0 | 0 | The paper studies benzoquinoline derivatives for antioxidant activity and does not involve the drug asparagine or its pharmacokinetics. |
| PGx | Ellis_1995 | not_relevant | 1 | 1 | The paper studies asparagine as a mutational substitution in the CYP2D6 enzyme, not as a drug with pharmacokinetic or pharmacodynamic parameters affected by genetics. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atomoxetine, not asparagine. |
| PGx | Farwick_2014 | not_relevant | 0 | 0 | The paper discusses the role of an asparagine residue in a yeast transporter's structure, not the pharmacokinetics or pharmacodynamics of the drug L-asparagine or asparaginase. |
| popPK | Fenrick_1997 | irrelevant | 0 | 0 | The paper investigates the structural role of glycosylating the amino acid asparagine in a protein receptor, not the pharmacokinetics of the drug asparagine. |
| popPK | Fiete_1991 | irrelevant | 0 | 0 | The paper describes a receptor for the glycoprotein hormone lutropin, not the pharmacokinetics of the drug asparagine. |
| popPK | Florez_2025 | irrelevant | 2 | 2 | The study reports absorption metrics (iAUC, Cmax) for asparagine from a meal challenge, but does not provide compartmental pharmacokinetic parameters (CL, V, ka) for asparagine as a drug. |
| PGx | Fonseca_2021 | not_relevant | 0 | 0 | The paper reviews strategies to improve L-asparaginase (the drug) but does not report pharmacogenomic effects on asparagine (the substrate/analyte) PK/PD parameters. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of bedaquiline and clarithromycin in zebrafish, with no mention of asparagine as the subject drug. |
| popPK | Fountain_2008 | irrelevant | 0 | 0 | The paper describes the permeation properties of a P2X receptor in green algae and mentions asparagine only as an amino acid residue in the protein structure, not as a pharmacokinetic subject drug. |
| popPK | Frankevich_2026 | irrelevant | 0 | 0 | The paper is a metabolomic study reporting static amino acid concentrations as biomarkers for gestational diabetes, not a pharmacokinetic study with disposition parameters. |
| popPK | Fukae_2026 | irrelevant | 0 | 0 | The paper uses d-asparagine as a GFR biomarker to develop an eGFR equation, rather than reporting pharmacokinetic parameters (CL, V, ka, etc.) for asparagine. |
| PGx | G_2018 | not_relevant | 0 | 0 | The study investigates LHCGR gene variants, not pharmacogenomics of asparagine. |
| PGx | Galway_1990 | not_relevant | 0 | 0 | The paper investigates the bioactivity of recombinant FSH variants, not the pharmacogenomic effect of gene variants on the PK/PD of asparagine. |
| popPK | Gauss_2011 | irrelevant | 0 | 0 | The paper describes yeast ERAD pathway mechanisms and the word "asparagine" refers to asparagine-linked glycosylation, not the pharmacokinetics of the drug asparagine. |
| PGx | Gibson_2021 | not_relevant | 2 | 1 | The paper is a perspective discussing pancreatitis toxicity and mentions that pharmacogenomic data can identify risk, but it does not report specific gene variants affecting PK/PD parameters. |
| PGx | Gill_2024 | not_relevant | 0 | 0 | The paper discusses N-glycosylation pathways and ALG10/ALG10B variants in the context of sleep and epilepsy, not the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| PGx | Girard-Bock_2016 | not_relevant | 0 | 0 | The paper discusses UGT2B7 variants and glycosylation, which are unrelated to the pharmacokinetics or pharmacodynamics of the drug L-asparaginase (or asparagine). |
| popPK | Goudet_2001 | irrelevant | 0 | 0 | The paper describes the electrophysiological effects of sea anemone toxins on sodium channels and does not report pharmacokinetic parameters for the drug asparagine. |
| PGx | Grimes_2021 | not_relevant | 5 | 2 | The paper reports a genetic association with a clinical adverse event (pancreatitis), not a change in pharmacokinetic or pharmacodynamic parameters. |
| popPK | Groenink_1996 | irrelevant | 0 | 0 | The paper discusses asparagine in the context of IgG glycosylation sites (asparagine-linked oligosaccharides), not as the subject drug for pharmacokinetic analysis. |
| popPK | Guedan_2020 | irrelevant | 0 | 0 | The paper discusses a specific asparagine amino acid residue in the CD28 protein of CAR-T cells, not the drug asparagine or its pharmacokinetics. |
| PGx | Gumbrevičius_2012 | not_relevant | 0 | 0 | The text discusses a drug interaction between paracetamol and simvastatin causing hepatotoxicity, but does not report a pharmacogenomic effect (gene variant/genotype) on a PK/PD parameter of the drug asparagine. |
| PGx | Guo_2022 | not_relevant | 0 | 0 | The paper investigates amino acid metabolomics as diagnostic biomarkers for hypertrophic cardiomyopathy and does not report pharmacogenomic effects on the PK/PD of the drug L-asparaginase (or asparagine). |
| popPK | Gándara-Mireles_2025 | irrelevant | 2 | 0 | The study models the pharmacokinetics of the enzyme L-asparaginase, not the substrate asparagine itself, and reports no numeric PK parameters for asparagine. |
| popPK | Halliwell_1999 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of mefenamic acid on GABA receptors, where asparagine is mentioned only as an amino acid residue (N290), not as a pharmacokinetic subject. |
| popPK | Hamdan_2002 | irrelevant | 0 | 0 | The study is a molecular biology/functional assay paper regarding a G protein-coupled receptor in *Schistosoma mansoni* where asparagine is merely an amino acid residue in the protein structure, not a drug subject to pharmacokinetic analysis. |
| popPK | Hanke_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of iclepertin, not asparagine. |
| popPK | Hoeben_2026 | irrelevant | 2 | 0 | The study reports pharmacokinetic parameters for Calaspargase Pegol (CalPEG), the enzyme that degrades asparagine, rather than for asparagine itself. |
| PGx | Hoefner_2026 | not_relevant | 0 | 0 | The paper investigates N-glycan processing and degradation pathways for a mutant protein, not the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| PGx | Hooker_2023 | not_relevant | 0 | 0 | The paper discusses asparagine metabolism in soybean plants, not the pharmacogenomics of asparagine as a drug in humans. |
| PGx | Horvath_2019 | not_relevant | 0 | 0 | The study reports pharmacodynamics of asparaginase in mice and details an analytical method for measuring metabolites; it does not examine gene variants or pharmacogenomic effects. |
| popPK | Hou_2020 | irrelevant | 0 | 0 | The paper describes a nanoparticle delivery system for paclitaxel and immunotherapy mechanisms, and does not contain any pharmacokinetic data or parameters for asparagine. |
| popPK | Hu_2021 | irrelevant | 0 | 0 | The study examines associations between air pollution and amino acid levels in plasma, rather than reporting pharmacokinetic parameters (CL, V, etc.) for asparagine as a drug. |
| popPK | Huang_2016 | irrelevant | 0 | 0 | The paper is about a C-type lectin in a prawn's immune system and has nothing to do with the drug asparagine. |
| popPK | Huang_2017 | irrelevant | 0 | 0 | The paper describes a C-type lectin in a crustacean and is unrelated to the pharmacokinetics of the drug asparagine. |
| PGx | Hundal_1987 | not_relevant | 0 | 0 | The paper investigates the physiological transport kinetics of glutamine in rat muscle and does not report any pharmacogenomic effects on asparagine. |
| popPK | Ideno_2026 | irrelevant | 0 | 0 | The paper studies lorlatinib, not asparagine. |
| popPK | Ishino_2013 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of engineered Fc domains/biotherapeutics, not the small molecule drug asparagine. |
| popPK | Jacob_2016 | irrelevant | 0 | 0 | The paper concerns amantadine resistance in avian influenza viruses, and "asparagine" is mentioned only as an amino acid in a mutation (S31N), not as the pharmacokinetic subject drug. |
| popPK | Jalily_2016 | irrelevant | 0 | 0 | The paper describes influenza A M2 ion channel inhibitors and mentions asparagine only as part of a mutation name (S31N), not as the subject drug for pharmacokinetic analysis. |
| popPK | Janzen_2017 | irrelevant | 0 | 0 | The paper is a molecular biology study on glycine receptor mutations, not a pharmacokinetic study of asparagine. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rivaroxaban, not asparagine. |
| PGx | Jiang_2022 | not_relevant | 0 | 0 | The paper focuses on maize genetics and cold stress tolerance, not human pharmacogenomics or drug kinetics/dynamics. |
| popPK | Kalailingam_2023 | irrelevant | 0 | 0 | The study is an immunotherapy/aging research paper in mice focusing on protein deamidation and is unrelated to the pharmacokinetics of the drug asparagine. |
| popPK | Kang_2021 | irrelevant | 0 | 0 | The paper describes an immune system protein in crabs, which is unrelated to the pharmacokinetics of asparagine. |
| popPK | Kapur_2008 | irrelevant | 0 | 0 | The paper is a mechanistic study of the CB1 cannabinoid receptor using site-directed mutagenesis (substituting aspartate with asparagine) and contains no pharmacokinetic data for the drug asparagine. |
| popPK | Karlsen_2026 | irrelevant | 0 | 0 | This is a benchmarking framework paper for covariate model building that does not report specific pharmacokinetic parameters for asparagine. |
| popPK | Kasama_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of interferon-beta, not the drug asparagine. |
| popPK | Keating_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the enzyme L-asparaginase/PEG-L-asparaginase, not the drug asparagine itself, and no quantitative PK parameters for asparagine are provided. |
| popPK | Kosugi_1992 | irrelevant | 0 | 0 | The paper is a molecular biology study on TSH receptor mutagenesis where "asparagine" refers to an amino acid substitution, not the drug asparagine. |
| popPK | Kowalski_2023 | irrelevant | 0 | 0 | The paper studies alpha-synuclein and calcium pumps, and contains no data for the drug asparagine. |
| popPK | Krajniak_1991 | irrelevant | 0 | 0 | The paper identifies a peptide structure in a blue crab and reports physiological activity (heart rate) and EC50 values, but does not report pharmacokinetic disposition parameters (CL, V, etc.) for asparagine. |
| popPK | Kraus_1998 | irrelevant | 0 | 0 | The paper is a review discussing the mechanistic role of carbamoylated amino acids (including carbamoyl-asparagine) in uremia, and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for asparagine. |
| popPK | Kroslak_2007 | irrelevant | 0 | 0 | The study investigates the functional properties of the mu opioid receptor (A118G polymorphism) in vitro, and "asparagine" refers to an amino acid substitution in the protein structure, not the drug asparagine. |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The study focuses on warfarin, theophylline, and tobramycin; asparagine is not mentioned or modeled. |
| popPK | Lafayette_2025 | irrelevant | 0 | 0 | The study evaluates ravulizumab, not asparagine, and reports efficacy endpoints (proteinuria, eGFR) rather than quantitative PK parameters for asparagine. |
| popPK | Lendaro_1992 | irrelevant | 0 | 0 | The paper concerns a hemoglobin variant involving an asparagine amino acid substitution, not the pharmacokinetics of the drug asparagine. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes pharmacokinetic modeling for PF-06804103, not asparagine. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper focuses on nanomaterial design for delivering asparaginase (which depletes asparagine), not on the quantitative pharmacokinetic parameters (CL, V, etc.) of asparagine itself. |
| PGx | Liao_2017 | not_relevant | 0 | 0 | The paper investigates the effect of glutamine metabolism and L-asparaginase on cancer stem cells; it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of asparagine itself. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The study focuses on the population pharmacokinetics of osimertinib, not asparagine. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The study characterizes the post-translational modification (deamidation) of the antibody rituximab, not the pharmacokinetics of the free amino acid drug asparagine. |
| popPK | Llevadot_2000 | irrelevant | 0 | 0 | The paper discusses lanoteplase, a fibrinolytic drug, not asparagine; asparagine is not the subject drug. |
| PGx | Lüttmann_1994 | not_relevant | 0 | 0 | The paper studies a genetic variant in apolipoprotein C-III and its effect on lipoprotein metabolism, which is unrelated to the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| PGx | Mackman_1996 | not_relevant | 0 | 0 | The paper studies CYP2D6 enzyme active-site topology using chemical probes and mutants, not the pharmacokinetics or pharmacodynamics of the drug L-asparagine. |
| PGx | Maier_1995 | not_relevant | 0 | 0 | The paper studies GTPase activity and hydrogenase maturation in Escherichia coli, unrelated to asparagine pharmacokinetics or pharmacodynamics. |
| popPK | Maqsood_2020 | irrelevant | 0 | 0 | The paper characterizes the in vitro biochemical properties of an L-asparaginase enzyme and contains no pharmacokinetic data or disposition parameters for asparagine. |
| PGx | Marafi_2022 | not_relevant | 0 | 0 | The paper reports a genetic disorder (SLC38A3 variants causing epileptic encephalopathy) and metabolic biomarkers, not the pharmacogenomic effect on the PK/PD of the drug asparagine. |
| popPK | Margas_2007 | irrelevant | 0 | 0 | The paper studies opioid receptor pharmacology in rat neurons, where 'asparagine' is mentioned only as an amino acid residue (A118G polymorphism), not as the subject drug. |
| popPK | Matherne_2026 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of the enzyme asparaginase (R-ASP), not the substrate asparagine. |
| PGx | Mayer_2006 | not_relevant | 0 | 0 | The paper discusses the A118G polymorphism in opioid receptors involving an asparagine residue, but it does not report the pharmacokinetics or pharmacodynamics of the amino acid asparagine. |
| popPK | McGurk_1998 | irrelevant | 0 | 0 | The study investigates the molecular mechanism of etomidate sensitivity in GABA receptors using Xenopus oocytes, with asparagine mentioned only as an amino acid residue in a mutation, not as a subject drug for pharmacokinetic analysis. |
| PGx | Medici_2021 | not_relevant | 0 | 0 | The paper discusses the use of asparagine plasma levels as a biomarker for Wilson Disease diagnosis, not the pharmacokinetics or pharmacodynamics of asparagine as a drug influenced by genetic variants. |
| popPK | Meng_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of an asparagine endopeptidase inhibitor (compound 11a-isopropyl), not the amino acid asparagine itself. |
| PGx | Mercer_2026 | not_relevant | 0 | 0 | The paper reports metabolic changes in a mouse model of neurodegeneration, not pharmacokinetic or pharmacodynamic effects of the drug asparagine mediated by a specific gene variant. |
| PGx | Michailidis_2021 | not_relevant | 0 | 0 | The paper discusses asparagine as a plant metabolite in fruit cracking, not as a drug or its PK/PD parameters. |
| popPK | Mockenhaupt_2005 | irrelevant | 0 | 0 | The paper studies sulfadoxine-pyrimethamine pharmacogenetics in Plasmodium falciparum, not asparagine PK. |
| PGx | Mohrmann_2005 | not_relevant | 0 | 0 | The paper investigates the protein structure and localization of the BCRP transporter, not the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| PGx | Montes-Grajales_2013 | not_relevant | 0 | 0 | The paper is about the protein binding targets of bisphenol A, not the pharmacokinetics or pharmacodynamics of asparagine, and contains no pharmacogenomic data. |
| popPK | Morimoto_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of the SARM compound SARM-2f; the mention of "asparagine" is in the context of the enzyme asparagine aminotransferase (AST) used as a liver function biomarker, not the drug asparagine. |
| popPK | Moro_2010 | irrelevant | 0 | 0 | This is a review of protein aging mechanisms (racemization) in Alzheimer's disease where asparagine refers to an amino acid residue, not a pharmacokinetic drug study. |
| PGx | Moskophidis_1995 | not_relevant | 0 | 0 | The paper studies viral immunology and CTL exhaustion, not the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| popPK | Mtemeli_2022 | irrelevant | 0 | 0 | The paper is an in silico study on Cucurbita maxima compounds for schistosomiasis and does not report PK parameters for asparagine. |
| PGx | Nagaoka_2012 | not_relevant | 0 | 0 | The paper discusses the N-glycosylation sites of the enzyme UGT2B7 (specifically asparagine residues) and its effect on the metabolism of zidovudine and morphine, not the pharmacokinetics of the drug asparagine itself. |
| popPK | Nagayama_1998 | irrelevant | 0 | 0 | The paper investigates protein folding and glycosylation of the thyrotropin receptor, not the pharmacokinetics of the drug asparagine. |
| popPK | Nakamura_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and bioactivity of ovine luteinizing hormone (oLH) isoforms, using asparagine only to describe the chemical structure (glycosylation) of the hormone rather than as the subject drug. |
| popPK | Narvekar_2026 | irrelevant | 0 | 0 | The paper studies antibody formulation stability (rituximab) and mentions asparagine only as an amino acid residue subject to deamidation, not as a pharmacokinetic subject drug. |
| PGx | Nelles_1992 | not_relevant | 0 | 0 | The paper investigates a variant of rt-PA (a plasminogen activator), not the drug asparagine. |
| PGx | Ntege_2016 | not_relevant | 0 | 0 | The paper focuses on malaria vaccine candidates and parasite genetics, not the pharmacogenomics of the drug asparagine. |
| popPK | OLeary_1992 | irrelevant | 0 | 0 | This is a study on acetylcholine receptor mutagenesis where asparagine is mentioned only as an amino acid residue in a mutation (D200N), not as a drug. |
| PGx | Oertel_2009 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects of an OPRM1 variant on opioid receptor signaling, not pharmacokinetic or pharmacodynamic parameters of asparagine. |
| popPK | Ohsawa_2013 | irrelevant | 0 | 0 | The paper concerns retinoid X receptor pharmacology and structural biology; "asparagine" is mentioned only as an amino acid residue (Asn-306) in the receptor protein, not as the subject drug for PK parameter measurement. |
| popPK | Ohtaki_1998 | irrelevant | 0 | 0 | The paper describes the expression and purification of the PACAP receptor, mentioning asparagine only in the context of asparagine-linked sugar chains, not as the subject drug for pharmacokinetic analysis. |
| popPK | Okazaki_1999 | irrelevant | 0 | 0 | The paper discusses a mutation in the calcium-sensing receptor gene and uses "asparagine" to refer to an amino acid residue, not the drug metabolite; it contains no pharmacokinetic data for asparagine. |
| popPK | Ooi_2026 | irrelevant | 0 | 0 | The paper analyzes the pharmacokinetics of elafibranor, not asparagine. |
| popPK | Oostendorp_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a contrast agent (quantum dots) labeled with a peptide, not the systemic disposition of asparagine as a drug. |
| popPK | Ottolia_2005 | irrelevant | 0 | 0 | The paper is a mechanistic study of the cardiac Na+/Ca2+ exchanger protein structure and function, not a pharmacokinetic study of the drug asparagine. |
| PGx | Ouattara_2022 | not_relevant | 0 | 0 | The paper analyzes genetic diversity of malaria antigens for vaccine design and does not report pharmacogenomic effects on the PK/PD of the drug asparagine. |
| popPK | Paiva_2020 | irrelevant | 0 | 0 | The paper is a phytochemical analysis of tea plant parts, not a pharmacokinetic study of the drug asparagine. |
| PGx | Pang_2026 | not_relevant | 0 | 0 | The paper is a review on plant biology and nitrogen metabolism in cereals, unrelated to human pharmacogenomics or the drug asparagine. |
| popPK | Panosyan_2004 | relevant | 4 | 2 | The study reports pharmacodynamic parameters (percent deamination, enzyme activity) and qualitative statements about asparagine levels, but it does not report quantitative pharmacokinetic disposition parameters (CL, V, ka) for asparagine in the provided text. |
| popPK | Papke_2005 | irrelevant | 0 | 0 | The paper focuses on alpha7 nicotinic acetylcholine receptors and uses asparagine only as a specific amino acid residue in the protein sequence, not as a drug subject to pharmacokinetic analysis. |
| popPK | Park_2026 | irrelevant | 0 | 0 | The paper characterizes N-glycosylation of an erythropoietin-fusion protein and does not study asparagine pharmacokinetics. |
| PGx | Pastorczak_2014 | not_relevant | 2 | 5 | The paper reports an association between ASNS genotype and clinical outcome (relapse risk) and early response, but does not report a pharmacokinetic (e.g., drug level) or pharmacodynamic (e.g., biomarker change) parameter for a specific drug (asparagine is not the drug; L-asparaginase is, but no PK/PD data is provided). |
| popPK | Perkins_2012 | irrelevant | 0 | 0 | The paper investigates glycine receptor mutagenesis and mentions "asparagine" only as an amino acid residue (A52N) substitution, not as a pharmacological subject. |
| popPK | Piotrowski_2010 | irrelevant | 0 | 0 | The paper discusses a genetic polymorphism in sex hormone-binding globulin associated with systemic lupus erythematosus, not the pharmacokinetics of the amino acid asparagine. |
| PGx | Popova_2019 | not_relevant | 1 | 2 | The study examines the pharmacodynamics of opioid drugs (DAMGO/morphine) on synaptic transmission, not the pharmacokinetic/pharmacodynamic profile of asparagine. |
| popPK | Powers_2026 | irrelevant | 0 | 0 | The study is a mechanistic immunology investigation into Salmonella infection and the integrated stress response, using asparagine only as a nutrient supplement to test host pathways, not as a pharmacokinetic subject. |
| popPK | Proks_1999 | irrelevant | 0 | 0 | The paper is an in-vitro study on Kir6.2 channel mutations where "asparagine" refers to an amino acid residue, not the drug. |
| popPK | Qian_2024 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of a drug (compound #11 A), an inhibitor of asparagine endopeptidase, rather than the pharmacokinetic disposition of asparagine itself. |
| popPK | Ralph_2024 | irrelevant | 0 | 0 | The study focuses on renal physiology (hypertension, proteinuria) in rats following uninephrectomy and does not involve the drug asparagine or report pharmacokinetic parameters for it. |
| PGx | Rayinda_2024 | not_relevant | 0 | 0 | The paper discusses CYP1B1 and oral contraception in relation to alopecia, not the pharmacokinetics or pharmacodynamics of asparagine. |
| PGx | Reichardt_1991 | not_relevant | 0 | 0 | The paper discusses GALT enzyme mutations in galactosemia, not pharmacokinetics or pharmacodynamics of the drug asparagine. |
| popPK | Reinert_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and structural characterization of the monoclonal antibody infliximab, not the drug asparagine. |
| popPK | Riccardi_1981 | irrelevant | 1 | 0 | The study focuses on L-asparaginase (an enzyme) pharmacokinetics and asparagine depletion levels rather than reporting quantitative disposition parameters (CL, V, t1/2 with V) for asparagine itself as the subject drug. |
| popPK | Roberts_1976 | irrelevant | 2 | 0 | The study reports qualitative findings (asparagine levels dropped to undetectable) and enzyme clearance, but provides no quantitative PK parameter values (like CL, Vd, or t1/2) for asparagine itself. |
| popPK | Roy_2010 | irrelevant | 0 | 0 | The paper investigates the role of asparagine residues in N-glycosylation of a receptor in vitro, which is a mechanistic molecular biology study, not a pharmacokinetic study of asparagine as a drug. |
| popPK | Rubin_2013 | irrelevant | 0 | 0 | The paper studies the cytotoxicity and glycosylation of eosinophil cationic protein (ECP) in cell lines, not the pharmacokinetics of the drug asparagine. |
| PGx | Sahebi_2015 | not_relevant | 0 | 0 | The paper discusses silicon biosilica formation in plants and mentions asparagine only as an amino acid in a biochemical context, not as a drug subject to pharmacogenomic analysis. |
| PGx | Sahu_2021 | not_relevant | 0 | 0 | The paper is a review of flux balance analysis and machine learning methods, with no specific pharmacogenomic data or effects reported for asparagine. |
| popPK | Sareneva_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of human interferon-gamma (IFN-gamma), not asparagine. |
| popPK | Schneider_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetics for a natriuretic peptide (CNP) analog, not the drug asparagine. |
| PGx | Scholze_2020 | not_relevant | 0 | 0 | The paper discusses asparagine as an amino acid substitution in a receptor subunit (D398N), not as the drug asparagine. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of ocrelizumab, not asparagine. |
| popPK | Shafqat_2023 | irrelevant | 0 | 0 | The study characterizes the enzyme L-asparaginase (which degrades asparagine) and reports enzyme kinetics, not the pharmacokinetic disposition parameters of asparagine itself. |
| popPK | Shoaf_2020 | irrelevant | 0 | 0 | The study focuses on the safety of tolvaptan and statin co-administration in ADPKD patients and does not report pharmacokinetic parameters for asparagine. |
| popPK | Shyamal_2025 | irrelevant | 0 | 0 | The paper is a computational study on EZH2 inhibitors and does not involve asparagine pharmacokinetics. |
| PGx | Singh_2022 | not_relevant | 0 | 0 | The paper studies nitrogen stress in maize and identifies genes for nitrogen metabolism (including asparagine synthetase) in plants, not the pharmacokinetics or pharmacodynamics of asparagine as a drug in humans. |
| PGx | Staklinski_2023 | not_relevant | 0 | 0 | The paper focuses on a rare genetic disorder (Asparagine Synthetase Deficiency) and the classification of variants using AI, not pharmacogenomics or drug PK/PD parameters. |
| PGx | Staklinski_2023_2 | not_relevant | 0 | 0 | The paper describes a genetic disease (ASNS deficiency) affecting endogenous asparagine synthesis, not a pharmacogenomic effect on the PK/PD of asparagine as an administered drug. |
| popPK | Steward_2000 | irrelevant | 0 | 0 | The paper studies the 5-HT3 receptor and mentions asparagine only as part of a specific amino acid mutation (F107N), not as a pharmacokinetic subject drug. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The study investigates asparagine as a biomarker for brown adipose tissue activity, not as a drug subject to pharmacokinetic characterization. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of 5-fluorouracil (5-FU), not asparagine. |
| popPK | Szabo_2022 | irrelevant | 0 | 0 | The paper is a structural characterization of the antibody omalizumab (specifically its N-glycosylation) and does not report pharmacokinetic parameters for the drug asparagine. |
| popPK | Szkudlinski_1995 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of Thyroid Stimulating Hormone (TSH) in rats, and "asparagine" is only mentioned in the context of "asparagine-linked oligosaccharide structures" on the TSH molecule, not as the subject drug. |
| popPK | Taichi_2015 | irrelevant | 0 | 0 | The study investigates dendrimeric N-glycoclusters (chemical probes) and does not report pharmacokinetic parameters for the drug L-asparagine. |
| popPK | Talluri_2023 | irrelevant | 0 | 0 | The paper is a review focusing on L-asparaginase (the enzyme) delivery systems and its side effects, rather than reporting pharmacokinetic parameters for L-asparagine (the amino acid substrate). |
| popPK | Tam_2023 | irrelevant | 0 | 0 | The study focuses on the enzyme asparaginase (ABD-ErS5) and its mechanism for depleting asparagine in an oncology context, rather than performing pharmacokinetic profiling of asparagine itself. |
| popPK | Tammimäki_2012 | irrelevant | 0 | 0 | The paper studies the effect of a genetic polymorphism on nicotinic acetylcholine receptor function in HEK cells, where asparagine is an amino acid, not a drug with pharmacokinetic properties. |
| popPK | Tanaka_2025 | irrelevant | 1 | 0 | The paper is a theoretical review using d-asparagine as a GFR biomarker, not a pharmacokinetic study of the drug L-asparagine, and no PK parameters are provided. |
| popPK | Tanaka_2025_2 | irrelevant | 0 | 0 | Asparagine is used as a diagnostic probe for GFR measurement, not as the subject drug for pharmacokinetic modeling. |
| popPK | Taniguchi_2023 | irrelevant | 2 | 9 | The study reports renal clearance of D-asparagine as a GFR marker, but does not present a population pharmacokinetic model or derive standard PK parameters (V, Q, ka) for asparagine itself. |
| PGx | Tanino_2026 | not_relevant | 0 | 0 | The paper investigates the effect of N-glycosylation on the transport kinetics of the OATP1B1 protein, not the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| popPK | Thompson_2002 | irrelevant | 0 | 0 | The study is a mechanistic pharmacological investigation of tracazolate's interaction with GABA receptors, not a pharmacokinetic study of the drug asparagine. |
| popPK | Tolhurst_2011 | irrelevant | 0 | 0 | The study investigates the mechanism of GLP-1 secretion triggered by asparagine and other amino acids in murine L cells, not the pharmacokinetic disposition (clearance, volume, etc.) of asparagine. |
| popPK | Tong_2023 | irrelevant | 0 | 0 | The paper is a review of the enzyme asparaginase (the therapeutic agent) and its history, not a pharmacokinetic study of the substrate asparagine itself, and no quantitative disposition parameters for asparagine are provided. |
| popPK | Torok_2022 | irrelevant | 0 | 0 | The paper investigates the effect of glucose on enzyme activity for N-glycan release in protein therapeutics, not the pharmacokinetics of the drug asparagine. |
| PGx | Torok_2022 | not_relevant | 0 | 0 | The paper investigates the effect of glucose on PNGase F enzyme activity for glycan release, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of asparagine. |
| PGx | Torrentino-Madamet_2014 | not_relevant | 0 | 0 | The paper reports k13 gene variants associated with artemisinin resistance in Plasmodium falciparum, not pharmacogenomic effects on the PK/PD of the drug asparagine. |
| popPK | Trotti_2001 | irrelevant | 0 | 0 | The paper investigates a mutation in a glutamate transporter (GLT1) and the drug is asparagine (an amino acid residue in the protein), not asparagine as a pharmacokinetic subject. |
| popPK | Vandenberg_1993 | irrelevant | 0 | 0 | This study is a mechanistic molecular biology paper on glycine receptors, where "asparagine" refers to an amino acid residue used in mutagenesis, not the drug asparagine. |
| popPK | Vats_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a 177Lu-labeled nanoprobes (carbon nanospheres conjugated with a peptide), not the pharmacokinetic disposition parameters of the drug asparagine itself. |
| PGx | Vaughan-Williams_2012 | not_relevant | 0 | 0 | The paper discusses asparagine as an amino acid residue in the Plasmodium falciparum MDR1 protein (codon 86), not the drug asparagine, and does not report pharmacogenomic effects on PK/PD. |
| popPK | Veloukas_2011 | irrelevant | 0 | 0 | The paper is a study on fungal resistance to boscalid involving an asparagine-to-isoleucine amino acid substitution, and contains no pharmacokinetic data for the drug asparagine. |
| PGx | Verderio_1995 | not_relevant | 0 | 0 | The paper describes a genetic defect in the CPT II gene affecting lipid metabolism, not the pharmacokinetics or pharmacodynamics of the drug asparagine. |
| popPK | Vicente_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for infliximab, not asparagine. |
| popPK | Voruganti_2021 | irrelevant | 0 | 0 | The paper discusses Asparagine as an amino acid residue (N297) in antibody glycosylation, not the drug asparagine, and contains no pharmacokinetic data. |
| popPK | Wang_1991 | irrelevant | 0 | 0 | The paper is a molecular biology study on alpha 2-adrenergic receptors where "asparagine" refers to an amino acid residue used in site-directed mutagenesis, not a pharmacokinetic drug. |
| popPK | Wang_1997 | irrelevant | 0 | 0 | The paper is a study of acetylcholine receptor kinetics and does not report pharmacokinetic parameters for the drug asparagine. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on lysosomal dysfunction in NAFLD involving asparagine synthetase and asparagine levels, but it does not report quantitative pharmacokinetic parameters (e.g., clearance, volume) for asparagine as a drug. |
| PGx | Wang_2019 | not_relevant | 0 | 0 | The paper focuses on the acetylomics of Toxoplasma gondii genotypes and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of asparagine. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper focuses on a bispecific checkpoint inhibitor (CD47/PD-L1) and does not involve asparagine or its pharmacokinetics. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics of polymyxin B, not asparagine. |
| popPK | Wang_2026_3 | irrelevant | 0 | 0 | The paper is a systematic review of voriconazole pharmacokinetics, which is a different drug than the subject drug asparagine. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The paper is a methodological simulation study focusing on uncertainty quantification techniques using generic simulated data, with no specific pharmacokinetic parameters reported for asparagine. |
| PGx | Watanabe_1995 | not_relevant | 0 | 0 | The paper discusses the glycoprotein F of measles virus and its asparagine-linked glycosylation, not the pharmacokinetics or pharmacodynamics of the drug L-asparagine. |
| PGx | Watanabe_1995_2 | not_relevant | 0 | 0 | The paper studies measles virus glycoprotein maturation and mentions asparagine residues in the context of glycosylation, not pharmacogenomics or pharmacokinetics of the amino acid asparagine. |
| PGx | Watanabe_2020 | not_relevant | 5 | 2 | The paper investigates an epigenetic mechanism (imprinting/methylation) of the ASNS gene affecting drug sensitivity (PD), but it does not report a pharmacogenomic effect based on a genetic variant, genotype, or phenotype in the traditional sense, nor does it provide quantitative fitted effect sizes for specific PK/PD parameters. |
| PGx | Weinstein_2001 | not_relevant | 2 | 1 | The paper mentions a correlation between the asparagine synthetase gene and L-asparaginase (the enzyme-drug), but it is a brief mention in the context of a broader review and does not provide specific quantitative PK/PD data for asparagine itself. |
| popPK | Welle_1989 | irrelevant | 0 | 0 | The study focuses on protein turnover and glucose metabolism, mentioning asparagine only as a plasma amino acid concentration change, not as a subject drug for pharmacokinetic modeling. |
| popPK | Wiśniewski_2019 | irrelevant | 0 | 0 | The paper studies vasopressin analogues, not asparagine. |
| PGx | Wu_2018 | not_relevant | 1 | 0 | The text only mentions asparaginase as a drug used in therapy without reporting any specific pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Xajil-Ramos_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tacrolimus, not asparagine. |
| popPK | Xu_1988 | irrelevant | 0 | 0 | The study investigates the structure and kinetics of the enzyme aspartate transcarbamylase in E. coli, not the pharmacokinetics of asparagine as a drug. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study focuses on vancomycin pharmacokinetics in critically ill patients and does not contain data for asparagine. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine), not asparagine, and contains no quantitative PK parameters for asparagine. |
| popPK | Yakubu_2025 | irrelevant | 0 | 0 | The study investigates metabolic changes in malaria patients but does not report pharmacokinetic parameters for asparagine. |
| popPK | Yamada_2023 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of the enzyme l-asparaginase (the drug), not the substrate asparagine. |
| popPK | Yan_1997 | irrelevant | 0 | 0 | The paper discusses asparagine as an amino acid residue in adenylyl cyclase protein structure, not as a pharmacokinetic subject drug. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The paper describes a sample preparation protocol for antibody-biologic fusion proteins in mice, not the pharmacokinetics of asparagine. |
| PGx | Yang_2022 | not_relevant | 0 | 0 | The paper concerns environmental effects of carbon nanotubes on earthworms, not human pharmacogenomics or asparagine pharmacokinetics. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of linezolid, not asparagine. |
| popPK | Yao_2025 | irrelevant | 0 | 0 | The paper studies Asparagine endopeptidase (an enzyme) in cancer cells, not the pharmacokinetics of the amino acid drug asparagine. |
| PGx | Youssef_2021 | not_relevant | 1 | 2 | The study reports associations between genotypes and toxicity/outcomes (pancreatitis, survival), not pharmacokinetic or pharmacodynamic parameters like drug concentration or target engagement. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a narrative review concerning mycophenolic acid pharmacokinetics, which is unrelated to the drug asparagine. |
| popPK | Yun_2007 | irrelevant | 0 | 0 | no_text gate: only 96 chars of text extracted (&lt; 400) |
| PGx | Zhang_2024 | not_relevant | 0 | 0 | The paper describes a genetic mutation in tea plants affecting chlorophyll synthesis and amino acid accumulation, not a human pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of asparagine. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper investigates the role of vimentin fragmentation in Alzheimer's disease and mentions asparagine endopeptidase (an enzyme) but does not study the pharmacokinetics of asparagine (the amino acid). |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper discusses plant physiology and asparagine synthetase in rice, which is unrelated to human pharmacogenomics of the drug asparagine. |
| popPK | Zhao_1998 | irrelevant | 0 | 0 | The paper investigates a reduced folate carrier mutation in murine leukemia cells affecting methotrexate transport; the mention of "asparagine" refers to an amino acid substitution (S46N) in the protein sequence, not pharmacokinetic parameters for the drug asparagine. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper focuses on the design and biological evaluation of HIV-1 protease inhibitors, where asparagine is used as a chemical linker within a drug molecule, not as a subject drug for pharmacokinetic study. |
| popPK | Zhuo_2021 | irrelevant | 0 | 0 | The paper is about NMR mapping of glycans on monoclonal antibodies (adalimumab and trastuzumab), not the pharmacokinetics of asparagine. |
| popPK | Zlotnikov_2025 | irrelevant | 0 | 0 | The paper studies receptor-mediated internalization of the enzyme L-Asparaginase, not the pharmacokinetics of the drug asparagine. |
| PGx | de_2023 | not_relevant | 0 | 0 | The paper discusses Rifaximin and nitrogen detoxification in organoids, not the pharmacogenomics of the drug Asparagine. |
| PGx | de_2024 | not_relevant | 0 | 0 | The paper describes the genome assembly of yeast strains for mead production, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of the drug asparagine. |
| popPK | İnci_2021 | irrelevant | 0 | 0 | The paper reports on the synthesis and in-vitro biomolecular interactions (DNA/BSA binding, cytotoxicity) of copper(II) complexes where asparagine is a ligand, not the pharmacokinetics of the drug asparagine itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basparagine%5D&amp;body=Drug%3A%20asparagine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_asparagine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
