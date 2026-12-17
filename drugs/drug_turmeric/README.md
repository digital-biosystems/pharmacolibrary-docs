<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turmeric&quot;}]"></div>

# Turmeric

- **generic name:** Turmeric
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14276](https://go.drugbank.com/drugs/DB14276) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Turmeric">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| curcumin glucuronide | metabolite | — (mass units only) | — | — | — | — |
| curcumin sulfate | metabolite | — (mass units only) | — | — | — | — |
| curcumol | metabolite | 236.355 | C15H24O2 | PubChem | [14240392](https://pubchem.ncbi.nlm.nih.gov/compound/14240392) | Zhang_2007 |
| germacrone | metabolite | 218.34 | C15H22O | PubChem | [6436348](https://pubchem.ncbi.nlm.nih.gov/compound/6436348) | Li_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: C9 clearance/volume outside the adult human window — check the species, the rou…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Li_2013_reference](drugs/drug_turmeric/Turmeric_Li2013_reference.md) | — | 1-compartment (no model) | 6 | Li YY et al., [Study on effect of Hypericum perforatu…, Zhongguo Zhong yao za zhi =… (2013) | — |
| <span class="pk-rf" hidden data-species="dog" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'CL' 21.9 L x h(-…</sub> | [Zhang_2007_reference](drugs/drug_turmeric/Turmeric_Zhang2007_reference.md) | — | 1-compartment (no model) | 4 | Zhang R et al., [Determination of curcumol in plasma by…, Yao xue xue bao = Acta phar… (2007) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Vareed_2008_reference](drugs/drug_turmeric/Turmeric_Vareed2008_reference.md) | — | general linear (no model) | 0 | Vareed SK et al., Pharmacokinetics of curcumin conjugate…, Cancer epidemiology, biomar… (2008) | [10.1158/1055-9965.EPI-07-2693](https://doi.org/10.1158/1055-9965.EPI-07-2693) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Kheradpezhouh_2016_TRPM2_current](drugs/drug_turmeric/pd_Kheradpezhouh_2016_TRPM2_current.md) | TRPM2 current ← curcumin · direct sigmoid Emax (Hill) effect | — | Kheradpezhouh E et al., Curcumin inhibits activation of TRPM2 c…, Redox biology (2016) | [10.1016/j.redox.2015.11.001](https://doi.org/10.1016/j.redox.2015.11.001) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Kwak_2023_CPV_2_NS1_endonuclease_activity](drugs/drug_turmeric/pd_Kwak_2023_CPV_2_NS1_endonuclease_activity.md) | CPV-2 NS1 endonuclease activity biomarker turnover ← turmeric | — | Kwak SH et al., Characterization of Natural Compounds a…, Journal of microbiology and… (2023) | [10.4014/jmb.2211.11040](https://doi.org/10.4014/jmb.2211.11040) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Liu_2006_Kv1_4](drugs/drug_turmeric/pd_Liu_2006_Kv1_4.md) | Kv1.4K+ current ← curcumin · direct sigmoid Emax (Hill) effect | — | Liu H et al., Curcumin potently blocks Kv1.4 potassiu…, Biochemical and biophysical… (2006) | [10.1016/j.bbrc.2006.04.020](https://doi.org/10.1016/j.bbrc.2006.04.020) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhang_2018_vasorelaxation](drugs/drug_turmeric/pd_Zhang_2018_vasorelaxation.md) | vasorelaxation ← Curcumin · direct sigmoid Emax (Hill) effect | — | Zhang H et al., The Curcumin-Induced Vasorelaxation in…, Annals of vascular surgery (2018) | [10.1016/j.avsg.2017.09.007](https://doi.org/10.1016/j.avsg.2017.09.007) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhang_2018_vasorelaxation_2](drugs/drug_turmeric/pd_Zhang_2018_vasorelaxation_2.md) | vasorelaxation ← Curcumin · direct sigmoid Emax (Hill) effect | — | Zhang H et al., The Curcumin-Induced Vasorelaxation in…, Annals of vascular surgery (2018) | [10.1016/j.avsg.2017.09.007](https://doi.org/10.1016/j.avsg.2017.09.007) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 04:17 | 57:40 | 2/1/0 | 5/0/0 | 0/0/0 | 1,845,950/120,894 | einfracz / qwen3.8-27b | 57 | 27/30 | 57/0 | 0 |

## Coverage

- **PubMed hits:** 555 matched, 149 returned
- **screened:** 58  ·  **relevant:** 6
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_13 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cheng_2019.pdf` | Cheng D et al., Pharmacokinetics, Pharmacodynamics, and…, Molecular pharmaceutics (2019) | popPK | 10 | [10.1021/acs.molpharmaceut.8b01246](https://doi.org/10.1021/acs.molpharmaceut.8b01246) | [30860383](https://pubmed.ncbi.nlm.nih.gov/30860383) | The study reports a population PK model for curcumin's major metabolite (COG) in humans, but the specific numeric parameter values are not present in the provided evidence text. |
| `Li_2013.pdf` | Li YY et al., [Study on effect of Hypericum perforatu…, Zhongguo Zhong yao za zhi =… (2013) | popPK | 10 |  | [23847963](https://pubmed.ncbi.nlm.nih.gov/23847963) | The study reports quantitative pharmacokinetic parameters (CL, Vd, Ka, t1/2) for zedoary turmeric oil (a turmeric derivative) in rabbits. |
| `Wang_2020.pdf` | Wang L et al., Pharmacokinetics and pharmacodynamics o…, Journal of pharmacokinetics… (2020) | popPK | 10 | [10.1007/s10928-020-09675-3](https://doi.org/10.1007/s10928-020-09675-3) | [32020381](https://pubmed.ncbi.nlm.nih.gov/32020381) | The study reports quantitative PK parameters (bioavailability, 2-compartment model) for curcumin (major component of turmeric) in rats, but specific numeric values for CL, V, or ka are not explicitly listed in the provided abstract text. |
| `Zhang_2007.pdf` | Zhang R et al., [Determination of curcumol in plasma by…, Yao xue xue bao = Acta phar… (2007) | popPK | 10 |  | [18050741](https://pubmed.ncbi.nlm.nih.gov/18050741) | The paper reports quantitative pharmacokinetic parameters (CL, Vd, T1/2) for curcumol, the main ingredient of zedoary turmeric, in Beagle dogs. |
| `Bangphumi_2016.pdf` | Bangphumi K et al., Pharmacokinetics of Curcumin Diethyl Di…, European journal of drug me… (2016) | popPK | 9 | [10.1007/s13318-015-0308-z](https://doi.org/10.1007/s13318-015-0308-z) | [26563392](https://pubmed.ncbi.nlm.nih.gov/26563392) | The study reports pharmacokinetic parameters for curcumin (the active component of turmeric) in rats, but the specific numeric values (CL, V, etc.) are not present in the provided abstract text. |
| `Boyanapalli_2018.pdf` | Boyanapalli SSS et al., Pharmacokinetics and Pharmacodynamics o…, Biopharmaceutics & drug dis… (2018) | popPK | 9 | [10.1002/bdd.2136](https://doi.org/10.1002/bdd.2136) | [29870054](https://pubmed.ncbi.nlm.nih.gov/29870054) | The study reports a two-compartmental PK model for curcumin in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| `Vareed_2008.pdf` | Vareed SK et al., Pharmacokinetics of curcumin conjugate…, Cancer epidemiology, biomar… (2008) | popPK | 9 | [10.1158/1055-9965.EPI-07-2693](https://doi.org/10.1158/1055-9965.EPI-07-2693) | [18559556](https://pubmed.ncbi.nlm.nih.gov/18559556) | The study reports quantitative PK parameters (AUC, Cmax, Tmax, t1/2) for curcumin conjugates in humans, which are the primary metabolites of turmeric's active component. |
| `Wang_2018.pdf` | Wang J et al., The pharmacokinetics and tissue distrib…, Biomedical chromatography :… (2018) | popPK | 9 | [10.1002/bmc.4267](https://doi.org/10.1002/bmc.4267) | [29689635](https://pubmed.ncbi.nlm.nih.gov/29689635) | The study reports quantitative pharmacokinetic parameters (AUC, t1/2) for curcumin (the major active component of turmeric) in mice, with values explicitly provided in the abstract. |
| `Yang_2007.pdf` | Yang KY et al., Oral bioavailability of curcumin in rat…, Journal of chromatography.… (2007) | popPK | 9 | [10.1016/j.jchromb.2007.03.010](https://doi.org/10.1016/j.jchromb.2007.03.010) | [17400527](https://pubmed.ncbi.nlm.nih.gov/17400527) | The study reports quantitative pharmacokinetic parameters (Cmax, Tmax, t1/2, bioavailability) for curcumin (the primary active component of turmeric) in rats. |
| `Gota_2010.pdf` | Gota VS et al., Safety and pharmacokinetics of a solid…, Journal of agricultural and… (2010) | popPK | 8 | [10.1021/jf9024807](https://doi.org/10.1021/jf9024807) | [20092313](https://pubmed.ncbi.nlm.nih.gov/20092313) | The study reports pharmacokinetic data for curcumin (turmeric) in humans, but the evidence only provides a single mean peak concentration (Cmax) and lacks specific quantitative parameters like clearance, volume, or half-life. |
| `Gupta_2011.pdf` | Gupta NK et al., Bioavailability enhancement of curcumin…, Journal of pharmaceutical s… (2011) | popPK | 8 | [10.1002/jps.22393](https://doi.org/10.1002/jps.22393) | [21374628](https://pubmed.ncbi.nlm.nih.gov/21374628) | The study reports pharmacokinetic parameters for curcumin (the main constituent of turmeric) in rats, but the specific numeric values are not present in the provided abstract text. |
| `Shoba_1998.pdf` | Shoba G et al., Influence of piperine on the pharmacoki…, Planta medica (1998) | popPK | 8 | [10.1055/s-2006-957450](https://doi.org/10.1055/s-2006-957450) | [9619120](https://pubmed.ncbi.nlm.nih.gov/9619120) | The study reports qualitative PK changes (half-life, clearance, bioavailability) for curcumin (turmeric) in rats and humans, but specific numeric parameter values (e.g., exact CL, V, t1/2) are not present in the provided text, only percentage changes and qualitative descriptions. |
| `You_2005.pdf` | You J et al., A HPLC method for the analysis of germa…, Journal of chromatography.… (2005) | popPK | 8 | [10.1016/j.jchromb.2005.06.032](https://doi.org/10.1016/j.jchromb.2005.06.032) | [16029964](https://pubmed.ncbi.nlm.nih.gov/16029964) | The study reports pharmacokinetic parameters for germacrone (a major component of turmeric oil) in rabbits, but the specific numeric values are not present in the provided evidence. |

<sub>queue written 2026-12-15 04:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd-AlGhafar_2026 | irrelevant | 0 | 0 | The paper describes the development and validation of spectrofluorimetric analytical methods for quantifying caffeic acid and curcumin, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Aggarwal_2009 | irrelevant | 0 | 0 | The paper is a review discussing the pharmacological basis and mechanisms of curcumin, not an original study reporting specific quantitative population-pharmacokinetic parameter values. |
| popPK | Aggarwal_2025 | irrelevant | 0 | 0 | The paper is a narrative review of nutraceuticals in cancer chemotherapy and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric/curcumin. |
| popPK | Al-Khalaifah_2026 | irrelevant | 0 | 0 | The paper is a review of phytogenic feed additives in poultry nutrition and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric. |
| popPK | Alghzawi_2024 | irrelevant | 0 | 0 | The paper is a case report of turmeric-induced liver injury and does not report any quantitative pharmacokinetic parameters. |
| popPK | Ali_2018 | irrelevant | 0 | 0 | The study is a mechanistic/toxicology investigation of curcumin's effects on kidney function and oxidative stress in rats, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Ali_2025 | irrelevant | 0 | 0 | The paper is a computational study on drug design for colorectal cancer targeting RPS20, and turmeric (curcumin) is only listed as one of many phytochemicals screened for binding affinity, with no pharmacokinetic parameters reported. |
| popPK | Assouab_2026 | irrelevant | 0 | 0 | The paper is a machine learning study on the immunomodulatory properties of medicinal plants and does not report any pharmacokinetic parameters for turmeric. |
| popPK | Bahari_2026 | irrelevant | 0 | 0 | The paper is an in-vitro and computational study focusing on COX inhibition and molecular docking, containing no pharmacokinetic parameters (CL, V, ka, etc.) for turmeric or its derivatives. |
| popPK | Bai_2016 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of curcumin's antimicrobial and immunomodulatory effects on macrophages, not a pharmacokinetic study. |
| popPK | Balaji_2009 | irrelevant | 0 | 0 | The study is an in silico cheminformatics prediction of ADME properties, not an experimental pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Bangphumi_2016 | relevant | 9 | 2 | The study reports pharmacokinetic parameters for curcumin (the active component of turmeric) in rats, but the specific numeric values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Barinda_2022 | irrelevant | 0 | 0 | The study is a mechanistic investigation of curcumin's effects on cancer progression and kidney injury, reporting gene expression and protein markers rather than pharmacokinetic parameters. |
| popPK | Berteina-Raboin_2025 | irrelevant | 0 | 0 | The paper is a review of fruit-induced drug interactions and mentions turmeric only as a dietary supplement that may affect bioavailability, without providing any quantitative pharmacokinetic parameters for turmeric itself. |
| popPK | Bolatkyzy_2025 | irrelevant | 0 | 0 | The paper is a review of phytochemicals for skin disorders and does not report any pharmacokinetic parameters for turmeric. |
| popPK | Bolger_2022 | irrelevant | 2 | 0 | The paper is a review discussing the relationship between in vitro efficacy and pharmacokinetics, but it does not report original quantitative PK parameter values (CL, V, etc.) for turmeric/curcumin in the provided evidence. |
| popPK | Boudou_2024 | irrelevant | 0 | 0 | The study focuses on phytochemical characterization, antioxidant/anti-inflammatory assays, and molecular docking of turmeric compounds against monkeypox proteins, containing no pharmacokinetic data. |
| popPK | Boyanapalli_2018 | relevant | 9 | 0 | The study reports a two-compartmental PK model for curcumin in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Bupparenoo_2021 | irrelevant | 0 | 0 | The study is a clinical trial measuring serum urate levels and uric acid clearance, not the pharmacokinetic parameters (CL, V, ka, etc.) of curcumin itself. |
| popPK | Chattopadhyay_2018 | irrelevant | 0 | 0 | The study is a toxicology/efficacy study in rats measuring liver/kidney function and oxidative stress markers, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka, etc.) for turmeric/curcumin. |
| popPK | Chen_2010 | irrelevant | 1 | 0 | The study investigates the effect of curcumin on caffeine metabolism (enzyme activity), not the pharmacokinetic parameters of curcumin itself. |
| popPK | Cheng_2019 | relevant | 10 | 0 | The study reports a population PK model for curcumin's major metabolite (COG) in humans, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Cho_2024 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and mechanistic analysis of turmeric and black pepper extracts on cancer cell lines, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Cárdenas_2021 | irrelevant | 0 | 0 | The study is an in-vitro/in-vivo mechanistic investigation of anti-inflammatory and cytotoxic effects, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.) for turmeric. |
| popPK | Darvesh_2012 | irrelevant | 0 | 0 | The paper is a review of curcumin's effects on liver cancer and does not report original quantitative pharmacokinetic parameters. |
| popPK | Dietrich-Muszalska_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of curcumin's antioxidant properties against lipid peroxidation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Durham_2026 | irrelevant | 0 | 0 | The study is a clinical trial assessing pain relief outcomes and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for turmeric. |
| popPK | El_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacological mechanism of curcumin as a positive allosteric modulator of alpha-7 nicotinic acetylcholine receptors and its effect on nociception, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Emami_2017 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of smooth muscle relaxation mechanisms, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.). |
| popPK | Everett_2007 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assessment of curcumin's effect on B-CLL cells and does not report pharmacokinetic parameters. |
| popPK | Fatima_2025 | irrelevant | 0 | 0 | The paper is a narrative review of nutraceuticals for chronic disease management and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric/curcumin. |
| popPK | Flory_2021 | irrelevant | 2 | 0 | The study reports relative AUC changes and in vitro parameters but does not provide absolute quantitative PK parameters (CL, V, ka) for turmeric/curcumin. |
| popPK | Frassová_2017 | irrelevant | 2 | 0 | The paper is a review article that discusses curcumin pharmacokinetics qualitatively but does not report original quantitative disposition parameters or specific numeric values. |
| popPK | Ghatbale_2025 | irrelevant | 0 | 0 | The paper is a microbiology study on bacteriophage evolution against Klebsiella pneumoniae, where "Turmeric" is the name of a specific phage strain, not the drug turmeric. |
| popPK | Gonda_1990 | irrelevant | 0 | 0 | The paper characterizes polysaccharides from Curcuma longa and their immunological activity, containing no pharmacokinetic data. |
| popPK | Gonda_1992 | irrelevant | 0 | 0 | The paper describes the isolation and immunological characterization of a polysaccharide from turmeric, not the pharmacokinetics of turmeric or its active compounds. |
| popPK | Gota_2010 | relevant | 8 | 2 | The study reports pharmacokinetic data for curcumin (turmeric) in humans, but the evidence only provides a single mean peak concentration (Cmax) and lacks specific quantitative parameters like clearance, volume, or half-life. |
| popPK | Gupta_2011 | relevant | 8 | 0 | The study reports pharmacokinetic parameters for curcumin (the main constituent of turmeric) in rats, but the specific numeric values are not present in the provided abstract text. |
| popPK | Gupta_2013 | irrelevant | 2 | 0 | This is a review article summarizing clinical trials and therapeutic roles, but it does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided text. |
| popPK | Gupta_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of hydrazinocurcumin (HZC), a distinct analogue, rather than turmeric or curcumin itself. |
| popPK | Hirun_2014 | irrelevant | 0 | 0 | The study focuses on food processing (drying optimization) and quality parameters, not pharmacokinetics. |
| popPK | Hu_2015 | irrelevant | 0 | 0 | The paper is a review of curcumin's mechanism in neurodegenerative diseases and does not report original quantitative pharmacokinetic parameters. |
| popPK | Ismail_2020 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and apoptosis assay of a curcumin analogue (MS13) and curcumin in cell lines, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Izadi_2024 | irrelevant | 0 | 0 | The paper is a review of curcumin's anti-aging effects and does not report original quantitative pharmacokinetic parameters for turmeric or curcumin. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotic-phytochemical interactions and antimicrobial resistance, containing no pharmacokinetic data or quantitative disposition parameters for turmeric. |
| popPK | Jamil_2018 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of isolated organ preparations (guinea pig) focusing on spasmolytic and inotropic activities, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Jamwal_2018 | irrelevant | 2 | 0 | This is a review article that summarizes pharmacokinetic data from other studies but does not present original quantitative parameter values (CL, V, etc.) in the provided evidence. |
| popPK | Janjua_2020 | irrelevant | 0 | 0 | The paper is a review of nanocurcumin formulations and mechanisms without reporting original quantitative pharmacokinetic parameter values. |
| popPK | Jia_2020 | irrelevant | 2 | 0 | The study focuses on the mechanistic role of MRP3 in the efflux of curcumin glucuronide (a metabolite) using knockout mice, reporting qualitative ratios and fold-changes rather than quantitative population PK parameters (CL, V, ka) for turmeric/curcumin. |
| popPK | Kalluru_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for paclitaxel, with turmeric acting as a co-administered herbal supplement rather than the subject drug. |
| popPK | Khosravi_2024 | irrelevant | 2 | 0 | This is a systematic review/critical analysis of clinical trials without original quantitative pharmacokinetic parameter values (CL, V, etc.) reported in the evidence. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a narrative review on phytochemicals for dementia and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric or curcumin. |
| popPK | Lara-Espinosa_2025 | irrelevant | 0 | 0 | The study focuses on the antimicrobial and immunomodulatory effects of curcumin in tuberculosis models, not on its pharmacokinetic disposition parameters. |
| popPK | Lebang_2026 | irrelevant | 0 | 0 | The paper is a review of Clerodendrum plants for metabolic syndrome and does not study turmeric or report any pharmacokinetic parameters. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The study focuses on the antinociceptive mechanism of a curcumin derivative (KMS4034) via TRPV1 modulation and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric or curcumin. |
| popPK | Lee_2014 | irrelevant | 0 | 0 | The study investigates the in-vitro antibacterial and antioxidant properties of turmeric extracts, not its pharmacokinetics. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper is a survey on natural health product usage and coding feasibility, not a pharmacokinetic study, and contains no PK parameters for turmeric. |
| popPK | Lehoczki_2025 | irrelevant | 0 | 0 | This is a narrative review of neuroprotective mechanisms and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric/curcumin. |
| popPK | Liu_2006 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology experiment measuring ion channel inhibition, not a pharmacokinetic study. |
| popPK | Lu_2020 | irrelevant | 0 | 0 | The study investigates the therapeutic mechanism of a herbal formula in a nephritis model, not the pharmacokinetics of turmeric. |
| popPK | Magini_2026 | irrelevant | 1 | 0 | The paper is a comprehensive review of curcumin's pharmacology and clinical outcomes, not an original study reporting quantitative population pharmacokinetic parameters (CL, V, ka) for turmeric/curcumin. |
| popPK | Mansouri_2026 | irrelevant | 0 | 0 | The paper is a review of natural compounds in breast cancer treatment and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric or curcumin. |
| popPK | Mashayekhi-Sardoo_2021 | irrelevant | 0 | 0 | The paper is a review of curcumin's effects on CYP450 enzyme activities (drug interactions) and does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for turmeric/curcumin. |
| popPK | Mathew_2019 | irrelevant | 0 | 0 | The study is an in-vitro formulation and drug release study of curcumin (a component of turmeric) in gold quantum clusters, reporting no in-vivo pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Mbougnia_2026 | irrelevant | 0 | 0 | The paper is a systematic review of ethnobotanical and in-vitro cytotoxicity data for African medicinal plants, containing no pharmacokinetic parameters for turmeric. |
| popPK | Nanbu_2013 | irrelevant | 0 | 0 | The study investigates the anti-UV activity of lignin-carbohydrate complexes in vitro, with turmeric only mentioned as a comparator with no pharmacokinetic data. |
| popPK | Nebrisi_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of curcumin's effect on nicotinic acetylcholine receptors, not a pharmacokinetic study. |
| popPK | Novaes_2017 | relevant | 8 | 2 | The study reports the disposition of tetrahydrocurcumin (a curcuminoid from turmeric) in rats, but specific quantitative PK parameters (CL, V, t1/2) are not explicitly listed in the provided text, only qualitative descriptions of phases and Tmax. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain pharmacokinetic data for turmeric. |
| popPK | Olotu_2020 | irrelevant | 2 | 0 | The paper is a review discussing curcumin pharmacokinetics generally but does not report original quantitative disposition parameters or specific numeric values in the provided evidence. |
| popPK | Panda_2021 | relevant | 8 | 2 | The study reports pharmacokinetic parameters (Cmax, AUC) for turmeric/curcumin in humans, but the specific numeric values are presented as fold-changes relative to a reference product rather than absolute values, and the table containing the data is not fully legible in the provided text. |
| popPK | Patel_2020 | irrelevant | 0 | 0 | The paper is a review of cellular and molecular mechanisms and does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) for turmeric/curcumin. |
| popPK | Pei_2024 | irrelevant | 0 | 0 | The paper is a comprehensive review of curcumin-loaded nanomaterials for Alzheimer's disease and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric/curcumin. |
| popPK | Priyanka_2026 | irrelevant | 0 | 0 | The paper is a review of the antimicrobial and phytochemical properties of neem (Azadirachta indica), not a pharmacokinetic study of turmeric. |
| popPK | Purpura_2018 | relevant | 8 | 4 | The study reports non-compartmental PK parameters (AUC, Cmax) for curcuminoids in humans, but specific clearance (CL) and volume (V) values are not explicitly listed in the provided text, and the table containing the numeric values is truncated. |
| popPK | Qi_2026 | irrelevant | 0 | 0 | The paper is a computational study (network pharmacology, molecular docking, MD simulations) investigating curcumin's molecular targets in breast cancer, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Ray_2015 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of curcumin on mitochondrial biogenesis in rat skeletal muscle and does not report any pharmacokinetic parameters. |
| popPK | Reid_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the curcumin analog EF-24, not for turmeric or curcumin itself. |
| popPK | Rodkvamtook_2012 | irrelevant | 0 | 0 | The study evaluates turmeric oil as a repellent against chiggers and reports ED50/EC50 values, not pharmacokinetic parameters. |
| popPK | Ryskalin_2020 | irrelevant | 0 | 0 | The paper is a review of curcumin's molecular mechanisms in glioblastoma and does not report pharmacokinetic parameters. |
| popPK | Ryskalin_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neuroprotection and autophagy in PC12 cells, containing no pharmacokinetic parameters. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review of herbal nanotechnology for UTIs and does not report quantitative pharmacokinetic parameters for turmeric. |
| popPK | Salimon_2026 | irrelevant | 0 | 0 | The paper is a review on azo-dye adulteration of palm oil and does not contain pharmacokinetic data for turmeric. |
| popPK | Segneanu_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived nanocarriers and does not report original quantitative pharmacokinetic parameters for turmeric. |
| popPK | Shaikh_2009 | irrelevant | 2 | 0 | The study reports a relative bioavailability increase (9-fold) but does not provide specific quantitative PK parameters (CL, V, ka, t1/2) for turmeric/curcumin in the evidence. |
| popPK | Shin_2026 | irrelevant | 0 | 0 | The study evaluates the antiviral efficacy of a turmeric and liquorice extract against a virus in fish, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for turmeric. |
| popPK | Shoba_1998 | relevant | 8 | 2 | The study reports qualitative PK changes (half-life, clearance, bioavailability) for curcumin (turmeric) in rats and humans, but specific numeric parameter values (e.g., exact CL, V, t1/2) are not present in the provided text, only percentage changes and qualitative descriptions. |
| popPK | Singh_2022 | irrelevant | 0 | 0 | The study is an in silico computational analysis of turmeric derivatives as SARS-CoV-2 inhibitors, not a pharmacokinetic study reporting quantitative disposition parameters for turmeric. |
| popPK | Singh_2025 | irrelevant | 0 | 0 | The study is an in-silico molecular docking and ADMET analysis of phytoconstituents, not a pharmacokinetic study reporting quantitative disposition parameters for turmeric. |
| popPK | Stasiłowicz-Krzemień_2024 | irrelevant | 0 | 0 | The paper focuses on the optimization of extraction methods (scCO2/NADES) and in-vitro biological activity/toxicity, containing no pharmacokinetic data. |
| popPK | Stohs_2019 | relevant | 4 | 8 | The study reports AUC and Cmax values for curcumin (the active constituent of turmeric) in humans, but lacks compartmental PK parameters like clearance (CL) or volume (V). |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a narrative review of natural supplements in breast cancer and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric/curcumin. |
| popPK | Tang_2017 | irrelevant | 0 | 0 | The paper is a review of the mechanisms of action of curcumin in Alzheimer's disease and does not report original quantitative pharmacokinetic parameters. |
| popPK | Vella_2020 | irrelevant | 0 | 0 | The paper is a study on the chemical composition and antimicrobial/antioxidant properties of essential oils, not a pharmacokinetic study. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review of nanocarrier delivery systems for diabetic wound healing and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for turmeric. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of natural kinase inhibitors in lung cancer and does not report quantitative pharmacokinetic parameters for turmeric. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanisms of curcumin in Alzheimer's disease mouse models, not its pharmacokinetic parameters. |
| popPK | Wang_2020 | relevant | 10 | 2 | The study reports quantitative PK parameters (bioavailability, 2-compartment model) for curcumin (major component of turmeric) in rats, but specific numeric values for CL, V, or ka are not explicitly listed in the provided abstract text. |
| popPK | Wojcik_2018 | irrelevant | 0 | 0 | The paper is a review of molecular mechanisms and does not report quantitative pharmacokinetic parameters for turmeric/curcumin. |
| popPK | Yallapu_2015 | irrelevant | 0 | 0 | The paper is a review article discussing curcumin nanoformulations and does not report original quantitative pharmacokinetic parameter values. |
| popPK | Yan_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for docetaxel, with curcumin (a turmeric component) used only as a pre-treatment agent to modify docetaxel's bioavailability, not as the subject drug. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | The study focuses on the mechanism of curcumin-protein interactions using click chemistry probes and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Yavarpour-Bali_2019 | irrelevant | 0 | 0 | The paper is a review article focusing on curcumin nanoparticles for CNS disorders and does not report original quantitative pharmacokinetic parameters for turmeric/curcumin. |
| popPK | Yeung_2018 | irrelevant | 0 | 0 | The paper is a review of herb-drug interactions and does not report original quantitative pharmacokinetic parameters for turmeric. |
| popPK | You_2005 | relevant | 8 | 0 | The study reports pharmacokinetic parameters for germacrone (a major component of turmeric oil) in rabbits, but the specific numeric values are not present in the provided evidence. |
| popPK | Zafar_2025 | irrelevant | 0 | 0 | The paper is a narrative review of curcumin's therapeutic effects in inflammatory diseases and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasorelaxation mechanisms and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for curcumin. |
| popPK | Zheng_2021 | irrelevant | 0 | 0 | The study investigates the antiviral mechanism of curcumol (a turmeric derivative) in vitro against EMCV, reporting no pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturmeric%5D&amp;body=Drug%3A%20turmeric%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turmeric%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 04:03 UTC</sub>
