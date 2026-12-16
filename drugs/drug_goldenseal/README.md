<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Goldenseal&quot;}]"></div>

# Goldenseal

- **generic name:** Goldenseal
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16594](https://go.drugbank.com/drugs/DB16594) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Goldenseal">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Zhang_2019_reference](drugs/drug_goldenseal/Goldenseal_Zhang2019_reference.md) | — | 1-compartment (no model) | 5 | Zhang Y et al., Evaluation of potential herb-drug inter…, Journal of ethnopharmacology (2019) | [10.1016/j.jep.2019.112097](https://doi.org/10.1016/j.jep.2019.112097) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Oyanna_2023_OCT3](drugs/drug_goldenseal/pd_Oyanna_2023_OCT3.md) | OCT3 activity ← Goldenseal extract · direct sigmoid Emax (Hill) effect | — | Oyanna VO et al., Goldenseal-Mediated Inhibition of Intes…, Drug metabolism and disposi… (2023) | [10.1124/dmd.123.001360](https://doi.org/10.1124/dmd.123.001360) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Oyanna_2023_PMAT](drugs/drug_goldenseal/pd_Oyanna_2023_PMAT.md) | PMAT activity ← Goldenseal extract · direct sigmoid Emax (Hill) effect | — | Oyanna VO et al., Goldenseal-Mediated Inhibition of Intes…, Drug metabolism and disposi… (2023) | [10.1124/dmd.123.001360](https://doi.org/10.1124/dmd.123.001360) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Oyanna_2023_THTR2](drugs/drug_goldenseal/pd_Oyanna_2023_THTR2.md) | THTR2 activity ← Goldenseal extract · direct sigmoid Emax (Hill) effect | — | Oyanna VO et al., Goldenseal-Mediated Inhibition of Intes…, Drug metabolism and disposi… (2023) | [10.1124/dmd.123.001360](https://doi.org/10.1124/dmd.123.001360) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Blöcher_2025](drugs/drug_goldenseal/pgx_Bl_cher_2025_CYP2D6_Q100.md) | Blöcher JA et al., Sex-Dependent Effects of CYP2D6 on the…, Clinical pharmacology and t… (2025) | [10.1002/cpt.3454](https://doi.org/10.1002/cpt.3454) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=goldenseal).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` metabolism | PGx paper |
| metabolism | liver | `CYP2D6` metabolism | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 02:17 | 22:50 | 0/1/0 | 3/0/0 | 0/0/1 | 575,354/25,285 | einfracz / qwen3.8-27b | 18 | 0/18 | 18/0 | 0 |

## Coverage

- **PubMed hits:** 77 matched, 77 returned
- **screened:** 19  ·  **relevant:** 3
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_14 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gupta_2015.pdf` | Gupta PK et al., Hydrastine pharmacokinetics and metabol…, Drug metabolism and disposi… (2015) | popPK | 10 | [10.1124/dmd.114.059410](https://doi.org/10.1124/dmd.114.059410) | [25609220](https://pubmed.ncbi.nlm.nih.gov/25609220) | The paper reports quantitative pharmacokinetic parameters (Cmax, Tmax, AUC, t1/2) for hydrastine, the primary active constituent of goldenseal, in humans. |
| `Abdel-Haq_2000.pdf` | Abdel-Haq H et al., Relaxant effects of Hydrastis canadensi…, Pharmacology & toxicology (2000) | pd | 4 | [10.1034/j.1600-0773.2000.d01-77.x](https://doi.org/10.1034/j.1600-0773.2000.d01-77.x) | [11129501](https://www.ncbi.nlm.nih.gov/pubmed/11129501) | metadata signals extractable PD data (EC50) |
| `Britton_2018.pdf` | Britton ER et al., Biochemometrics to Identify Synergists…, Journal of natural products (2018) | pd | 4 | [10.1021/acs.jnatprod.7b00654](https://doi.org/10.1021/acs.jnatprod.7b00654) | [29091439](https://www.ncbi.nlm.nih.gov/pubmed/29091439) | metadata signals extractable PD data (IC50) |
| `Budzinski_2000.pdf` | Budzinski JW et al., An in vitro evaluation of human cytochr…, Phytomedicine : internation… (2000) | pd | 4 | [10.1016/S0944-7113(00)80044-6](https://doi.org/10.1016/S0944-7113(00)80044-6) | [10969720](https://www.ncbi.nlm.nih.gov/pubmed/10969720) | metadata signals extractable PD data (IC50) |
| `Leyte-Lugo_2017.pdf` | Leyte-Lugo M et al., Secondary Metabolites from the Leaves o…, Phytochemistry letters (2017) | pd | 4 | [10.1016/j.phytol.2017.03.012](https://doi.org/10.1016/j.phytol.2017.03.012) | [28736584](https://www.ncbi.nlm.nih.gov/pubmed/28736584) | metadata signals extractable PD data (IC50) |
| `Budzinski_2007.pdf` | Budzinski JW et al., Modulation of human cytochrome P450 3A4…, Canadian journal of physiol… (2007) | pgx | 7 | [10.1139/Y07-091](https://doi.org/10.1139/Y07-091) | [18066144](https://www.ncbi.nlm.nih.gov/pubmed/18066144) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Chatterjee_2003.pdf` | Chatterjee P et al., Human cytochrome p450 inhibition and me…, Drug metabolism and disposi… (2003) | pgx | 7 | [10.1124/dmd.31.11.1391](https://doi.org/10.1124/dmd.31.11.1391) | [14570772](https://www.ncbi.nlm.nih.gov/pubmed/14570772) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Etheridge_2007.pdf` | Etheridge AS et al., An in vitro evaluation of cytochrome P4…, Planta medica (2007) | pgx | 7 | [10.1055/s-2007-981550](https://doi.org/10.1055/s-2007-981550) | [17611934](https://www.ncbi.nlm.nih.gov/pubmed/17611934) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Hermann_2012.pdf` | Hermann R et al., Clinical evidence of herbal drugs as pe…, Planta medica (2012) | pgx | 7 | [10.1055/s-0032-1315117](https://doi.org/10.1055/s-0032-1315117) | [22855269](https://www.ncbi.nlm.nih.gov/pubmed/22855269) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `McDonald_2020.pdf` | McDonald MG et al., Modulation of Major Human Liver Microso…, Drug metabolism and disposi… (2020) | pgx | 7 | [10.1124/dmd.120.091041](https://doi.org/10.1124/dmd.120.091041) | [32591416](https://www.ncbi.nlm.nih.gov/pubmed/32591416) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Nguyen_2021.pdf` | Nguyen JT et al., Assessing Transporter-Mediated Natural…, Clinical pharmacology and t… (2021) | pgx | 7 | [10.1002/cpt.2107](https://doi.org/10.1002/cpt.2107) | [33174626](https://www.ncbi.nlm.nih.gov/pubmed/33174626) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Sandhu_2003.pdf` | Sandhu RS et al., Influence of goldenseal root on the pha…, Journal of clinical pharmac… (2003) | pgx | 7 | [10.1177/0091270003258660](https://doi.org/10.1177/0091270003258660) | [14551183](https://www.ncbi.nlm.nih.gov/pubmed/14551183) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Wang_2015.pdf` | Wang X et al., An ex vivo approach to botanical-drug i…, Journal of ethnopharmacology (2015) | pgx | 7 | [10.1016/j.jep.2015.01.021](https://doi.org/10.1016/j.jep.2015.01.021) | [25623616](https://www.ncbi.nlm.nih.gov/pubmed/25623616) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Lo_2013.pdf` | Lo SN et al., Inhibition of CYP1 by berberine, palmat…, Toxicology and applied phar… (2013) | pgx | 5 | [10.1016/j.taap.2013.07.005](https://doi.org/10.1016/j.taap.2013.07.005) | [23886934](https://www.ncbi.nlm.nih.gov/pubmed/23886934) | metadata signals extractable PGX data (CYP1) |

<sub>queue written 2026-12-13 02:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdel-Haq_2000 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on isolated guinea pig trachea reporting EC50 values, not a pharmacokinetic study with disposition parameters for goldenseal. |
| popPK | Adiwidjaja_2022 | irrelevant | 2 | 0 | The study is a PBPK model predicting drug-drug interactions where goldenseal acts as a perpetrator affecting imatinib/bosutinib, not a study reporting quantitative PK parameters (CL, V, etc.) for goldenseal itself as the subject drug. |
| popPK | Aggarwal_2025 | irrelevant | 0 | 0 | This is a narrative review of nutraceuticals in cancer that mentions goldenseal only as an example in a list of herbal products, containing no pharmacokinetic data or quantitative disposition parameters for it. |
| popPK | Arian_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of a drug interaction using in vitro human enteroid monolayers and does not report pharmacokinetic parameters (CL, V, ka, etc.) for goldenseal itself. |
| popPK | Bajrai_2025 | irrelevant | 0 | 0 | The paper is an in silico study of specific phytochemical compounds (not the whole drug goldenseal) targeting a bacterial enzyme, reporting predicted ADMET properties and binding affinities rather than experimental pharmacokinetic parameters for goldenseal. |
| popPK | Britton_2018 | irrelevant | 0 | 0 | The study is an in vitro mechanistic analysis of antimicrobial synergy and metabolite identification, reporting no pharmacokinetic parameters for goldenseal. |
| popPK | Budzinski_2000 | irrelevant | 0 | 0 | The study is an in vitro mechanistic assay measuring CYP3A4 inhibition (IC50) of an herbal extract, not a pharmacokinetic study reporting disposition parameters for goldenseal. |
| PGx | Budzinski_2000 | not_relevant | 0 | 0 | The paper reports in vitro CYP3A4 inhibition by goldenseal, but does not investigate pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Budzinski_2007 | not_relevant | 0 | 0 | The paper reports the modulation of drug-metabolizing enzymes by the drug (goldenseal), not the effect of a gene variant on the PK/PD of the drug. |
| popPK | Chatterjee_2003 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of CYP450 inhibition, not a pharmacokinetic study reporting disposition parameters like clearance or volume for goldenseal. |
| PGx | Chatterjee_2003 | not_relevant | 0 | 0 | The paper investigates CYP450 inhibition by goldenseal in vitro but does not report on gene variants or genotypes (pharmacogenomics). |
| PGx | Cheung_2026 | not_relevant | 0 | 0 | The paper is a case report on a patient without a specified gene variant, and it lacks quantitative PK/PD data regarding the effect of goldenseal. |
| PGx | Cheung_2026_2 | not_relevant | 0 | 0 | The paper is a clinical case report describing the therapeutic efficacy of a drug combination, not a pharmacogenomic study linking specific genetic variants to changes in the PK/PD parameters of goldenseal. |
| popPK | Etheridge_2007 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of enzyme inhibition and transporter interaction, not a pharmacokinetic study reporting disposition parameters for goldenseal. |
| PGx | Etheridge_2007 | not_relevant | 0 | 0 | The paper evaluates in vitro inhibition of CYP450 and P-glycoprotein by herbal extracts without investigating the effect of human gene variants or genotypes on these parameters. |
| popPK | Guo_2011 | irrelevant | 0 | 0 | The study investigates the effect of berberine (an alkaloid found in goldenseal) on cytochrome P450 enzymes, not the pharmacokinetic parameters of goldenseal itself. |
| PGx | Guo_2011 | not_relevant | 0 | 0 | The study investigates dose-dependent pharmacokinetic changes (CYP inhibition) in mice, not pharmacogenomic effects (gene variants) on drug response. |
| popPK | Gupta_2009 | irrelevant | 0 | 0 | The paper describes the validation of an analytical method (LC-MS/MS) for hydrastine and berberine, not a study reporting population pharmacokinetic parameters (CL, V, t1/2, etc.) for goldenseal. |
| PGx | Gurley_2005 | not_relevant | 1 | 10 | The paper reports the effect of goldenseal on CYP enzyme activity (PK of probe drugs), not the effect of a gene variant/genotype on the PK/PD of goldenseal. |
| popPK | Gurley_2007 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the probe drug digoxin to assess transporter modulation by goldenseal, not the pharmacokinetics of goldenseal itself. |
| PGx | Gurley_2008 | not_relevant | 2 | 10 | The paper reports a pharmacokinetic interaction (CYP2D6 inhibition) caused by goldenseal, but does not investigate the effect of a human gene variant or genotype on the pharmacokinetics or pharmacodynamics of goldenseal itself. |
| popPK | Habtemariam_2020 | irrelevant | 0 | 0 | The paper is a review of berberine's pharmacology and gut microbiota interactions, not a PK study of goldenseal. |
| PGx | Hermann_2012 | not_relevant | 0 | 0 | The paper is a systematic review of herb-drug pharmacokinetic interactions and does not report any pharmacogenomic effects (gene variant/genotype/phenotype) on PK or PD parameters of goldenseal. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a narrative review on phytochemicals for dementia and mentions goldenseal only as a source plant for alkaloids; it contains no pharmacokinetic data for goldenseal. |
| popPK | Lee_2006 | irrelevant | 0 | 0 | The paper is a review discussing goldenseal's in-vitro enzyme inhibition potential regarding antiretroviral drugs, without reporting any quantitative pharmacokinetic parameters (CL, V, etc.) for goldenseal itself. |
| popPK | Leyte-Lugo_2017 | irrelevant | 0 | 0 | The paper focuses on the chemical identification of secondary metabolites in goldenseal leaves and their in vitro antibacterial activity, containing no pharmacokinetic data. |
| popPK | Lo_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP1 enzyme inhibition by goldenseal alkaloids, reporting no pharmacokinetic disposition parameters for goldenseal itself. |
| PGx | Lo_2013 | not_relevant | 0 | 10 | The paper reports CYP inhibition by goldenseal alkaloids but does not report a human pharmacogenomic effect (gene variant/genotype) on the PK/PD of goldenseal itself. |
| popPK | Mandal_2020 | irrelevant | 0 | 0 | The paper is a critical review of efficacy and toxicology, not a primary study reporting quantitative pharmacokinetic parameters. |
| PGx | McDonald_2020 | not_relevant | 0 | 0 | The paper investigates the in vitro interaction between goldenseal alkaloids and human CYP450 enzymes, not the effect of human genetic variants (pharmacogenomics) on goldenseal pharmacokinetics or pharmacodynamics. |
| popPK | Mills_2005 | irrelevant | 0 | 0 | The paper is a systematic review that lists goldenseal as one of the subjects of previous trials but does not report original quantitative pharmacokinetic parameters for goldenseal itself. |
| popPK | Moloudi_2024 | irrelevant | 0 | 0 | The study is an in-vitro investigation of berberine-loaded liposomes for photodynamic therapy in cancer cells, containing no pharmacokinetic data for goldenseal or berberine. |
| popPK | Nguyen_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetic effects of goldenseal on probe drugs (midazolam, rosuvastatin, metformin, furosemide) to assess drug interactions, rather than reporting the pharmacokinetic parameters (CL, V, etc.) of goldenseal itself. |
| PGx | Nguyen_2021 | not_relevant | 0 | 0 | The paper focuses on transporter-mediated natural product-drug interactions generally, does not specifically study goldenseal, and does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Nguyen_2025 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of metformin after co-administration with goldenseal, reporting no quantitative disposition parameters for goldenseal itself. |
| popPK | Oyanna_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of metformin (the probe drug) to assess drug-drug interactions with goldenseal; it does not report PK parameters for goldenseal itself. |
| popPK | Oyanna_2024 | irrelevant | 0 | 0 | This is a mechanistic review of intestinal drug-bioherb interactions that discusses goldenseal generally, but it does not report original quantitative PK parameter values for goldenseal. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review on herbal nanotechnology for urinary tract infections and does not mention goldenseal or report any pharmacokinetic parameters. |
| popPK | Sandhu_2003 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of indinavir (the subject drug) to test for interactions with goldenseal, rather than reporting PK parameters for goldenseal itself. |
| PGx | Sandhu_2003 | not_relevant | 0 | 0 | The paper studies the effect of a food/herb (goldenseal) on the PK of a drug (indinavir), not a pharmacogenomic effect on the PK/PD of goldenseal itself. |
| popPK | Sevior_2010 | irrelevant | 0 | 0 | The paper reports in-vitro CYP inhibition data (IC50) for goldenseal, not pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| PGx | Sevior_2010 | not_relevant | 0 | 0 | The paper reports direct CYP enzyme inhibition by goldenseal in vitro, not a pharmacogenomic effect mediated by a specific gene variant or genotype. |
| popPK | Shi_2012 | irrelevant | 0 | 0 | The paper is a narrative review on drug interactions with herbal medicines and does not report any original quantitative pharmacokinetic parameters for goldenseal. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not report pharmacokinetic parameters for goldenseal. |
| popPK | Vyshnavi_2023 | irrelevant | 0 | 0 | The paper is an in-silico study focusing on molecular docking and dynamics of goldenseal phytochemicals with breast cancer targets, not a pharmacokinetic study of the drug itself. |
| popPK | Wang_2015 | irrelevant | 1 | 0 | The study focuses on in vitro/ex vivo enzyme inhibition (CYP2C9/CYP3A4) and drug interactions, reporting no pharmacokinetic disposition parameters (CL, V, t1/2) for goldenseal itself. |
| PGx | Wang_2015 | not_relevant | 0 | 0 | The paper is a proof-of-concept study using an ex vivo human liver model to assess interaction mechanisms, likely focusing on CYP enzymes or transporters, but it does not report in vivo pharmacogenomic variations (genotypes) affecting the PK/PD of goldenseal in humans. |
| popPK | Wanwimolruk_2014 | irrelevant | 0 | 0 | The paper is a review of CYP-mediated drug interactions where goldenseal is discussed as an herbal agent affecting other drugs (like cyclosporine or indinavir), not as the subject of pharmacokinetic characterization (no CL, V, or ka values for goldenseal itself are reported). |
| PGx | Wanwimolruk_2014 | not_relevant | 0 | 0 | The paper is a general review of CYP-mediated herbal drug interactions and does not report any pharmacogenomic effects (gene variants) on the PK/PD of goldenseal or any other specific drug. |
| popPK | Wopken_2026 | irrelevant | 0 | 0 | The study assesses in vitro cardiotoxicity using microelectrode arrays and reports electrophysiological changes, but contains no pharmacokinetic or disposition parameters. |
| popPK | Xu_2019 | irrelevant | 0 | 0 | This is a review of enzyme-mediated herb-drug interactions where goldenseal is mentioned only as an example of a co-administered herb, with no quantitative PK parameters reported for goldenseal itself. |
| popPK | Yamaura_2011 | irrelevant | 0 | 0 | The study focuses on goldenseal's inhibition of CYP enzymes and its effect on acetaminophen toxicity/PK, not on the pharmacokinetic disposition parameters (CL, V, t1/2) of goldenseal itself. |
| PGx | Yamaura_2011 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic interaction between goldenseal and acetaminophen in rats, but it does not report any pharmacogenomic effects (genotype-phenotype associations) on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Zadoyan_2012 | not_relevant | 0 | 0 | The paper describes the pharmacokinetic effects of goldenseal on CYP enzymes but does not report how human genetic variants modify these effects or goldenseal's PK/PD. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of oseltamivir and its interaction with Radix Scutellariae, not goldenseal. |
| popPK | van_2025 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of neurotoxicity using microelectrode arrays and does not report pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgoldenseal%5D&amp;body=Drug%3A%20goldenseal%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_goldenseal%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 02:11 UTC</sub>
