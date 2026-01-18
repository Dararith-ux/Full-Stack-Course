import requests
from bs4 import BeautifulSoup
import re

def check_url(url):
    """
    Checks if a URL is related to Artificial Intelligence or Machine Learning, and not Biology or Astrology.
    """
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()  # Raise an exception for bad status codes
        soup = BeautifulSoup(response.text, 'html.parser')
        text = soup.get_text().lower()

        ai_ml_keywords = [
            'artificial intelligence', 'machine learning', 'ai', 'ml',
            'deep learning', 'neural network', 'computer vision',
            'natural language processing', 'robotics', 'data science',
            'pattern recognition', 'expert systems'
        ]

        excluded_keywords = [
            'biology', 'bio', 'astrology', 'astronomy', 'medicine', 'chemical',
            'chemistry', 'life science'
        ]

        for keyword in excluded_keywords:
            if re.search(r'\b' + keyword + r'\b', text):
                return False  # Exclude if it contains excluded keywords

        for keyword in ai_ml_keywords:
            if re.search(r'\b' + keyword + r'\b', text):
                return True  # Include if it contains AI/ML keywords

        return False

    except requests.exceptions.RequestException as e:
        print(f"Error fetching {url}: {e}")
        return False

if __name__ == "__main__":
    people = [
        {"name": "Maoliang Bu", "url": "https://nubs.nju.edu.cn/bml/list.htm"},
        {"name": "KaHo Yuen", "url": "https://www.khyuen.info/"},
        {"name": "Liuna Geng", "url": "https://sociology.nju.edu.cn/so_en/f8/91/c61228a718993/page.htm"},
        {"name": "Liuna Geng", "url": "https://orcid.org/0000-0002-2237-8851"},
        {"name": "Binbin Peng", "url": "https://public.nju.edu.cn/English2822/Faculty/ByTitle/20230508/i245345.html"},
        {"name": "Yaxuan Jing", "url": "https://www.x-mol.com/groups/jing_yaxuan?lang=en"},
        {"name": "Rui Zhang", "url": "https://chnzhangrui.github.io"},
        {"name": "Mousong Wu", "url": "https://sites.google.com/view/mousongwu/home"},
        {"name": "Tingting Wang", "url": "https://med.nju.edu.cn/wtt1/main.psp"},
        {"name": "Jinlin Chen", "url": "https://jinlinc.github.io/CEE-NJU/"},
        {"name": "Mengxiong Wu", "url": "https://hjxy.nju.edu.cn/English/Faculty/FulltimeTeacher/DepartmentofEnvironmentalSciences/TenuretrackAssociateProfessor/20250109/i307865.html"},
        {"name": "Dong Wang", "url": "https://es.nju.edu.cn/wd_en/list.htm"},
        {"name": "Daxin Liu", "url": "https://dxliunju.github.io/"},
        {"name": "Chengsheng Yang", "url": "https://sser.nju.edu.cn/en/info/1012/1491.htm"},
        {"name": "Bin Bian", "url": "https://sser.nju.edu.cn/en/info/1012/1501.htm"},
        {"name": "WeiWei Zhao", "url": "https://chem.nju.edu.cn/zww/list.htm"},
        {"name": "Liangren Zhang", "url": "https://history.nju.edu.cn/zlr/main.htm"},
        {"name": "Yuanyuan Wang", "url": "https://www.x-mol.com/groups/yywang"},
        {"name": "Shaolin Zhu", "url": "https://chem.nju.edu.cn/zsl_en/list.htm"},
        {"name": "Sandro Veiga", "url": "https://nh.nju.edu.cn/en/info/1051/6772.htm"},
        {"name": "Rong Hu", "url": "https://sgos.nju.edu.cn/hr1/list.htm"},
        {"name": "Qian Yu", "url": "https://www.researchgate.net/profile/Qian_Yu7"},
        {"name": "Long Yang", "url": "https://scholar.google.com.hk/citations?user=P2gn7G4AAAAJ&hl=en"},
        {"name": "Huiling Yuan", "url": "https://as.nju.edu.cn/as_en/00/e6/c20738a327910/page.htm"},
        {"name": "Huilin Chen", "url": "https://as.nju.edu.cn/as_en/50/3f/c20738a544831/page.htm"},
        {"name": "Hongyan Zhang", "url": "http://grips.zju.edu.cn/2024/1218/c78837a3123207/page.psp"},
        {"name": "Chunmei Ma", "url": "https://www.researchgate.net/profile/Chunmei-Ma-2"},
        {"name": "Cheng Gu", "url": "https://hjxy.nju.edu.cn/English/Faculty/FulltimeTeacher/DepartmentofEnvironmentalSciences/Professors/20230328/i240945.html"},
        {"name": "Binbin Zhang", "url": "https://astronomy.nju.edu.cn/EN/People/Professors/20200707/i113754.html"},
        {"name": "Zhen Zhou", "url": "http://grips.zju.edu.cn/2024/1218/c78840a3123283/page.psp"},
        {"name": "Kuanyu Li", "url": "https://med.nju.edu.cn/medenglish/68/f4/c55098a616692/page.htm"},
        {"name": "Jiayu Chen", "url": "https://life.nju.edu.cn/cjy2/list.htm"},
        {"name": "Dijun Chen", "url": "https://compbio.nju.edu.cn/"},
        {"name": "Yuxi Tian", "url": "http://itcc.nju.edu.cn/sms/index_eng.html"},
        {"name": "Yi Cao", "url": "https://biomech.nju.edu.cn"},
        {"name": "Mengning Ding", "url": "https://mdinglab.weebly.com"},
        {"name": "Lei Zhang", "url": "https://lezhang.web.cern.ch/lezhang"},
        {"name": "Jingjing Zhang", "url": "https://www.x-mol.com/groups/JJZ_DNA"},
        {"name": "Hui Wei", "url": "https://weilab.nju.edu.cn/"},
        {"name": "Haocheng Quan", "url": "https://quanlabnju.com/"},
        {"name": "Hao Dong", "url": "https://donghaolab.com/"},
        {"name": "Changjin Wan", "url": "https://ese.nju.edu.cn/wcj/list.htm"},
    ]

    for person in people:
        is_ai_ml_related = check_url(person["url"])
        print(f"{person['name']}: {'AI/ML related' if is_ai_ml_related else 'Not AI/ML related'}")
